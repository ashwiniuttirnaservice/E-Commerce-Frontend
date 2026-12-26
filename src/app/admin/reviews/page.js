'use client';

import { useEffect, useState } from 'react';
import { api } from '../../../lib/api';
import { badgeClass } from '../../../lib/status';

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
                        <th></th>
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
                                <div className="flex flex-wrap gap-2">
                                    <button
                                        className="btn secondary"
                                        onClick={() =>
                                            moderate(r._id, 'approved')
                                        }
                                    >
                                        Approve
                                    </button>
                                    <button
                                        className="btn secondary"
                                        onClick={() =>
                                            moderate(r._id, 'rejected')
                                        }
                                    >
                                        Reject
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
