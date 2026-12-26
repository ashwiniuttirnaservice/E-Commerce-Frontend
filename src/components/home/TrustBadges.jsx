export default function TrustBadges({ badges }) {
    return (
        <section className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {badges.map((b, i) => (
                <div
                    key={b.title}
                    className="flex flex-col items-center gap-2 rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-sm"
                >
                    <span
                        className={`flex h-11 w-11 items-center justify-center rounded-full ${
                            i % 2 === 0
                                ? 'bg-brand-50 text-brand-600'
                                : 'bg-accent-50 text-accent-600'
                        }`}
                    >
                        <b.icon size={22} strokeWidth={1.8} />
                    </span>
                    <p className="text-sm font-semibold text-slate-900">
                        {b.title}
                    </p>
                    <p className="text-xs text-slate-500">{b.desc}</p>
                </div>
            ))}
        </section>
    );
}
