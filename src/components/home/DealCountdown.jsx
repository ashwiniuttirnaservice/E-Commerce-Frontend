'use client';

import { useEffect, useState } from 'react';
import { Clock } from 'lucide-react';

function msUntilMidnight() {
    const now = new Date();
    const midnight = new Date(now);
    midnight.setHours(24, 0, 0, 0);
    return midnight - now;
}

function format(ms) {
    const total = Math.max(0, Math.floor(ms / 1000));
    const pad = (n) => String(n).padStart(2, '0');
    const h = Math.floor(total / 3600);
    const m = Math.floor((total % 3600) / 60);
    const s = total % 60;
    return `${pad(h)}:${pad(m)}:${pad(s)}`;
}

/** "Ends in HH:MM:SS" chip counting down to local midnight, when daily deals reset. */
export default function DealCountdown() {
    // Rendered only after mount so server and client HTML match.
    const [remaining, setRemaining] = useState(null);

    useEffect(() => {
        setRemaining(msUntilMidnight());
        const id = setInterval(() => setRemaining(msUntilMidnight()), 1000);
        return () => clearInterval(id);
    }, []);

    if (remaining === null) return null;

    return (
        <span
            className="inline-flex items-center gap-1.5 rounded-md bg-sale/10 px-2 py-1 text-xs font-semibold text-sale tabular-nums"
            aria-label={`Deals end in ${format(remaining)}`}
        >
            <Clock size={13} strokeWidth={2.2} />
            Ends in {format(remaining)}
        </span>
    );
}
