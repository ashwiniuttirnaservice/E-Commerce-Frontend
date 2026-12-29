'use client';

import { useEffect, useState } from 'react';
import { Check, X } from 'lucide-react';
import { api } from '../../../lib/api';
import { badgeClass } from '../../../lib/status';

const actionBtn =
    'flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg transition disabled:cursor-not-allowed disabled:opacity-50';
const approveBtn = `${actionBtn} bg-emerald-50 text-emerald-700 hover:bg-emerald-100`;
const rejectBtn = `${actionBtn} bg-rose-50 text-rose-700 hover:bg-rose-100`;

export default function AdminReviewsPage() {
    const [reviews, setReviews] = useState([]);
    const [error, setError] = useState('');

    function load() {
        api.get('/admin/reviews')
            .then(setReviews)
            .catch((err) => setError(err.message));
    }

    useEffect(load, []);

    async function moderate(id, moderationStatus) {
        await api.patch(`/admin/reviews/${id}/moderate`, { moderationStatus });
        load();
    }

    return (
        <div>
            <h1>Reviews</h1>
            {error && <p className="error-text mt-4">{error}</p>}
            <table className="admin-table">
                <thead>
                    <tr>
                        <th>Rating</th>
                        <th>Comment</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {reviews.map((r) => (
                        <tr key={r._id}>
                            <td className="font-medium">★ {r.rating} / 5</td>
                            <td className="max-w-xs truncate text-slate-600">
                                {r.comment}
                            </td>
                            <td>
                                <span
                                    className={badgeClass(r.moderationStatus)}
                                >
                                    {r.moderationStatus}
                                </span>
                            </td>
                            <td>
                                <div className="flex flex-wrap justify-end gap-2">
                                    <button
                                        type="button"
                                        className={approveBtn}
                                        onClick={() =>
                                            moderate(r._id, 'approved')
                                        }
                                        disabled={
                                            r.moderationStatus === 'approved'
                                        }
                                        aria-label="Approve review"
                                        title="Approve"
                                    >
                                        <Check size={16} />
                                    </button>
                                    <button
                                        type="button"
                                        className={rejectBtn}
                                        onClick={() =>
                                            moderate(r._id, 'rejected')
                                        }
                                        disabled={
                                            r.moderationStatus === 'rejected'
                                        }
                                        aria-label="Reject review"
                                        title="Reject"
                                    >
                                        <X size={16} />
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
