'use client';

import { useState } from 'react';
import Link from 'next/link';
import { MessageSquareText, Star } from 'lucide-react';
import { api } from '../../lib/api';
import StarRating from './StarRating';

// Fixed time zone so the server and the browser render the same date.
const dateFormat = new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'Asia/Kolkata',
});

/** Approved reviews, plus the form to submit a new one for moderation. */
export default function ProductReviews({ productId, reviews }) {
    const [formOpen, setFormOpen] = useState(false);
    const [rating, setRating] = useState(5);
    const [comment, setComment] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [error, setError] = useState(null);

    async function submitReview(e) {
        e.preventDefault();
        setError(null);
        setSubmitted(false);
        setSubmitting(true);
        try {
            await api.post(`/products/${productId}/reviews`, {
                rating,
                comment,
            });
            setSubmitted(true);
            setRating(5);
            setComment('');
        } catch (err) {
            setError(err);
        } finally {
            setSubmitting(false);
        }
    }

    const average = reviews.length
        ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
        : 0;

    const writeButton = !formOpen && (
        <button
            type="button"
            className="btn secondary"
            onClick={() => setFormOpen(true)}
        >
            Write a review
        </button>
    );

    return (
        <section
            id="reviews"
            aria-labelledby="reviews-title"
            className="scroll-mt-6 border-t border-slate-200 pt-10"
        >
            <h2 id="reviews-title" className="text-xl sm:text-2xl">
                Customer reviews
            </h2>

            {reviews.length === 0 ? (
                <div className="mt-5 flex flex-wrap items-center gap-4 rounded-2xl bg-slate-50 p-5">
                    <MessageSquareText
                        size={28}
                        strokeWidth={1.5}
                        className="shrink-0 text-brand-600"
                    />
                    <div className="min-w-48 flex-1">
                        <p className="font-semibold text-slate-900">
                            No reviews yet
                        </p>
                        <p className="text-sm text-slate-600">
                            Bought this product? Help others by sharing what you
                            think.
                        </p>
                    </div>
                    {writeButton}
                </div>
            ) : (
                <div className="mt-5 grid grid-cols-1 items-start gap-8 md:grid-cols-[18rem_minmax(0,1fr)] lg:gap-14">
                    <div>
                        <div className="flex items-center gap-3">
                            <span className="text-4xl font-bold text-slate-900">
                                {average.toFixed(1)}
                            </span>
                            <div>
                                <StarRating
                                    rating={Number(average.toFixed(1))}
                                />
                                <p className="text-sm text-slate-500">
                                    {reviews.length}{' '}
                                    {reviews.length === 1
                                        ? 'review'
                                        : 'reviews'}
                                </p>
                            </div>
                        </div>
                        <ul className="mb-5 mt-4 flex flex-col gap-2">
                            {[5, 4, 3, 2, 1].map((n) => {
                                const count = reviews.filter(
                                    (r) => r.rating === n,
                                ).length;
                                return (
                                    <li
                                        key={n}
                                        className="flex items-center gap-3 text-sm text-slate-600"
                                    >
                                        <span className="w-12 shrink-0">
                                            {n} star
                                        </span>
                                        <span
                                            aria-hidden="true"
                                            className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100"
                                        >
                                            <span
                                                className="block h-full rounded-full bg-amber-500"
                                                style={{
                                                    width: `${(count / reviews.length) * 100}%`,
                                                }}
                                            />
                                        </span>
                                        <span className="w-6 text-right tabular-nums">
                                            {count}
                                        </span>
                                    </li>
                                );
                            })}
                        </ul>
                        {writeButton}
                    </div>
                    <ul className="divide-y divide-slate-200">
                        {reviews.map((r) => (
                            <li key={r._id} className="py-5 first:pt-0">
                                <div className="flex flex-wrap items-center gap-3">
                                    <StarRating rating={r.rating} />
                                    {r.createdAt && (
                                        <time
                                            dateTime={r.createdAt}
                                            className="text-xs text-slate-500"
                                        >
                                            {dateFormat.format(
                                                new Date(r.createdAt),
                                            )}
                                        </time>
                                    )}
                                </div>
                                {r.comment && (
                                    <p className="mt-2 max-w-prose whitespace-pre-line wrap-break-word text-slate-700">
                                        {r.comment}
                                    </p>
                                )}
                            </li>
                        ))}
                    </ul>
                </div>
            )}

            {formOpen && (
                <form
                    onSubmit={submitReview}
                    className="mt-6 max-w-xl rounded-2xl bg-slate-50 p-5"
                >
                    <h3>Write a review</h3>
                    <fieldset className="mt-3">
                        <legend className="text-sm font-medium text-slate-700">
                            Rating
                        </legend>
                        <div className="mt-1 flex text-amber-500">
                            {[1, 2, 3, 4, 5].map((n) => (
                                <label
                                    key={n}
                                    className="relative cursor-pointer rounded p-1 has-focus-visible:outline-2 has-focus-visible:outline-brand-500"
                                >
                                    <input
                                        type="radio"
                                        name="rating"
                                        value={n}
                                        checked={rating === n}
                                        onChange={() => setRating(n)}
                                        className="sr-only"
                                    />
                                    <Star
                                        size={26}
                                        strokeWidth={1.5}
                                        fill={
                                            n <= rating
                                                ? 'currentColor'
                                                : 'none'
                                        }
                                    />
                                    <span className="sr-only">
                                        {n} star{n === 1 ? '' : 's'}
                                    </span>
                                </label>
                            ))}
                        </div>
                    </fieldset>
                    <div className="form-field mt-4">
                        <label htmlFor="review-comment">Comment</label>
                        <textarea
                            id="review-comment"
                            rows={4}
                            value={comment}
                            onChange={(e) => setComment(e.target.value)}
                        />
                    </div>
                    <div aria-live="polite">
                        {error && (
                            <p className="error-text mb-3">
                                {error.status === 401 ? (
                                    <>
                                        <Link
                                            href="/account"
                                            className="underline"
                                        >
                                            Sign in
                                        </Link>{' '}
                                        to write a review.
                                    </>
                                ) : (
                                    error.message
                                )}
                            </p>
                        )}
                        {submitted && (
                            <p className="mb-3 text-sm font-medium text-emerald-700">
                                Thanks! Your review has been submitted for
                                approval.
                            </p>
                        )}
                    </div>
                    <button className="btn" type="submit" disabled={submitting}>
                        {submitting ? 'Submitting…' : 'Submit review'}
                    </button>
                </form>
            )}
        </section>
    );
}
