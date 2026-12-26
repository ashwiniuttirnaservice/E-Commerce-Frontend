const COLORS = {
    // order statuses
    pending: 'badge-yellow',
    confirmed: 'badge-yellow',
    processing: 'badge-yellow',
    packed: 'badge-yellow',
    shipped: 'badge-yellow',
    delivered: 'badge-green',
    cancelled: 'badge-red',
    return_requested: 'badge-red',
    returned: 'badge-red',
    // payment statuses
    paid: 'badge-green',
    failed: 'badge-red',
    refunded: 'badge-gray',
    // generic
    active: 'badge-green',
    inactive: 'badge-gray',
    blocked: 'badge-red',
    published: 'badge-green',
    draft: 'badge-gray',
    archived: 'badge-red',
    approved: 'badge-green',
    rejected: 'badge-red',
    // contact message statuses
    new: 'badge-yellow',
    read: 'badge-gray',
    resolved: 'badge-green',
};

export function badgeClass(status) {
    return `badge ${COLORS[status] || 'badge-gray'}`;
}
