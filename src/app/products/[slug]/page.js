'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { CheckCircle2, ShoppingCart } from 'lucide-react';
import { api } from '../../../lib/api';

export default function ProductDetailPage() {
    const { slug } = useParams();
    const [product, setProduct] = useState(null);
    const [quantity, setQuantity] = useState(1);
    const [variantSku, setVariantSku] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    useEffect(() => {
        api.get(`/products/${slug}`)
            .then((data) => {
                setProduct(data);
                if (data.variants?.length) setVariantSku(data.variants[0].sku);
            })
            .catch((err) => setError(err.message));
    }, [slug]);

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
        </div>
    );
}
