'use client';

import { useEffect, useState } from 'react';
import { api } from '../../../lib/api';
import { badgeClass } from '../../../lib/status';

export default function AdminContactMessagesPage() {
  const [messages, setMessages] = useState([]);
  const [error, setError] = useState('');

  function load() {
    api.get('/admin/contact-messages').then(setMessages).catch((err) => setError(err.message));
  }

  useEffect(load, []);

  async function setStatus(id, status) {
    await api.patch(`/admin/contact-messages/${id}/status`, { status });
    load();
  }

  return (
    <div>
      <h1>Contact messages</h1>
      {error && <p className="error-text mt-4">{error}</p>}

      {messages.length === 0 ? (
        <p className="mt-6 text-slate-500">No messages yet.</p>
      ) : (
        <div className="mt-6 flex flex-col gap-4">
          {messages.map((m) => (
            <div key={m._id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <strong className="text-slate-900">{m.name}</strong>
                  <span className="ml-2 text-sm text-slate-500">{m.email}</span>
                </div>
                <span className={badgeClass(m.status)}>{m.status}</span>
              </div>
              <p className="mt-3 text-sm text-slate-600">{m.message}</p>
              <p className="mt-2 text-xs text-slate-400">
                {new Date(m.createdAt).toLocaleString()}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {m.status !== 'read' && (
                  <button className="btn secondary" onClick={() => setStatus(m._id, 'read')}>Mark read</button>
                )}
                {m.status !== 'resolved' && (
                  <button className="btn secondary" onClick={() => setStatus(m._id, 'resolved')}>Mark resolved</button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
