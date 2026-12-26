'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { CheckCircle2, ShoppingCart, Star } from 'lucide-react';
import { api } from '../../../lib/api';

export default function ProductDetailPage() {
    const { slug } = useParams();
    const [product, setProduct] = useState(null);
    const [quantity, setQuantity] = useState(1);
    const [variantSku, setVariantSku] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    const [reviews, setReviews] = useState([]);
    const [newReview, setNewReview] = useState({ rating: 5, comment: '' });
    const [reviewError, setReviewError] = useState('');
    const [reviewMessage, setReviewMessage] = useState('');
    const [submittingReview, setSubmittingReview] = useState(false);

    function loadReviews(productId) {
        api.get(`/products/${productId}/reviews`).then(setReviews).catch(() => {});
    }

    useEffect(() => {
        api.get(`/products/${slug}`)
            .then((data) => {
                setProduct(data);
                if (data.variants?.length) setVariantSku(data.variants[0].sku);
                loadReviews(data._id);
            })
            .catch((err) => setError(err.message));
    }, [slug]);

    async function submitReview(e) {
        e.preventDefault();
        setReviewError('');
        setReviewMessage('');
        setSubmittingReview(true);
        try {
            await api.post(`/products/${product._id}/reviews`, newReview);
            setReviewMessage('Thanks! Your review has been submitted for approval.');
            setNewReview({ rating: 5, comment: '' });
        } catch (err) {
            setReviewError(err.message);
        } finally {
            setSubmittingReview(false);
        }
    }

    async function addToCart() {
        setMessage('');
        setError('');
        try {
            await api.post('/cart/items', {
                productId: product._id,
                variantSku,
                quantity: Number(quantity),
            });
            setMessage('Added to cart');
        } catch (err) {
            setError(err.message);
        }
    }

    if (error && !product) return <p className="error-text">{error}</p>;
    if (!product) return <p className="text-slate-500">Loading...</p>;

    return (
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
            <div>
                <img
                    src={product.images?.[0] || ''}
                    alt={product.name}
                    className="aspect-square w-full rounded-2xl border border-slate-200 bg-slate-100 object-cover shadow-sm"
                />
            </div>
            <div>
                <h1>{product.name}</h1>
                <div className="price mt-2 text-2xl">
                    {product.salePrice ? (
                        <>
                            <span className="sale">₹{product.salePrice}</span>
                            <span className="original">₹{product.price}</span>
                        </>
                    ) : (
                        <span>₹{product.price}</span>
                    )}
                </div>
                <p className="mt-4 text-slate-600">{product.description}</p>
                <p className="mt-2 text-sm font-medium">
                    {product.stock > 0 ? (
                        <span className="text-emerald-600">
                            {product.stock} in stock
                        </span>
                    ) : (
                        <span className="text-rose-600">Out of stock</span>
                    )}
                </p>

                {product.variants?.length > 0 && (
                    <div className="form-field mt-5">
                        <label>Variant</label>
                        <select
                            className="input"
                            value={variantSku}
                            onChange={(e) => setVariantSku(e.target.value)}
                        >
                            {product.variants.map((v) => (
                                <option key={v.sku} value={v.sku}>
                                    {[v.size, v.color]
                                        .filter(Boolean)
                                        .join(' / ')}{' '}
                                    ({v.stock} in stock)
                                </option>
                            ))}
                        </select>
                    </div>
                )}

                <div className="form-field w-28">
                    <label>Quantity</label>
                    <input
                        className="input"
                        type="number"
                        min={1}
                        value={quantity}
                        onChange={(e) => setQuantity(e.target.value)}
                    />
                </div>

                <button
                    className="btn mt-2 flex items-center gap-1.5"
                    onClick={addToCart}
                    disabled={product.stock <= 0}
                >
                    <ShoppingCart size={16} />
                    Add to cart
                </button>
                {message && (
                    <p className="mt-3 flex items-center gap-1.5 text-sm font-medium text-emerald-600">
                        <CheckCircle2 size={16} />
                        {message}
                    </p>
                )}
                {error && <p className="error-text mt-3">{error}</p>}
            </div>

            <div className="md:col-span-2">
                <h2>Reviews</h2>

                {reviews.length === 0 ? (
                    <p className="mt-3 text-sm text-slate-500">No reviews yet — be the first to review this product.</p>
                ) : (
                    <div className="mt-4 flex flex-col gap-3">
                        {reviews.map((r) => (
                            <div key={r._id} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                                <div className="flex items-center gap-1 text-amber-500">
                                    {Array.from({ length: 5 }).map((_, i) => (
                                        <Star key={i} size={14} fill={i < r.rating ? 'currentColor' : 'none'} strokeWidth={1.5} />
                                    ))}
                                </div>
                                {r.comment && <p className="mt-2 text-sm text-slate-600">{r.comment}</p>}
                            </div>
                        ))}
                    </div>
                )}

                <form onSubmit={submitReview} className="mt-6 max-w-md rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <h3>Write a review</h3>
                    <div className="form-field mt-3">
                        <label>Rating</label>
                        <select
                            className="input"
                            value={newReview.rating}
                            onChange={(e) => setNewReview({ ...newReview, rating: Number(e.target.value) })}
                        >
                            {[5, 4, 3, 2, 1].map((n) => (
                                <option key={n} value={n}>{n} star{n === 1 ? '' : 's'}</option>
                            ))}
                        </select>
                    </div>
                    <div className="form-field">
                        <label>Comment</label>
                        <textarea
                            className="input"
                            rows={3}
                            value={newReview.comment}
                            onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                        />
                    </div>
                    {reviewError && <p className="error-text">{reviewError}</p>}
                    {reviewMessage && <p className="mt-1 text-sm font-medium text-emerald-600">{reviewMessage}</p>}
                    <button className="btn mt-1" type="submit" disabled={submittingReview}>
                        {submittingReview ? 'Submitting…' : 'Submit review'}
                    </button>
                </form>
            </div>
        </div>
    );
}
