/**
 * Thin fetch wrapper. All calls go to /api/* which next.config.js rewrites to the
 * NestJS backend, so the auth cookie stays same-origin from the browser's point of view.
 */
async function request(path, { method = 'GET', body, cache } = {}) {
    const res = await fetch(`/api${path}`, {
        method,
        cache,
        credentials: 'include',
        headers: body ? { 'Content-Type': 'application/json' } : undefined,
        body: body ? JSON.stringify(body) : undefined,
    });

    const contentType = res.headers.get('content-type') || '';
    const data = contentType.includes('application/json')
        ? await res.json()
        : null;

    if (!res.ok) {
        const message = (data && data.message) || res.statusText;
        const error = new Error(
            Array.isArray(message) ? message.join(', ') : message,
        );
        // Lets callers tell "please sign in" (401) apart from other failures.
        error.status = res.status;
        throw error;
    }
    return data;
}

async function upload(path, file) {
    const formData = new FormData();
    formData.append('file', file);

    const res = await fetch(`/api${path}`, {
        method: 'POST',
        credentials: 'include',
        body: formData,
    });

    const data = await res.json().catch(() => null);
    if (!res.ok) {
        throw new Error((data && data.message) || res.statusText);
    }
    return data;
}

export const api = {
    get: (path, opts) => request(path, { ...opts, method: 'GET' }),
    post: (path, body, opts) =>
        request(path, { ...opts, method: 'POST', body }),
    patch: (path, body, opts) =>
        request(path, { ...opts, method: 'PATCH', body }),
    delete: (path, opts) => request(path, { ...opts, method: 'DELETE' }),
    upload,
};
