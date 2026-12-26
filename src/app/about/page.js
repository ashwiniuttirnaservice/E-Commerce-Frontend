const STATS = [
    { label: 'Happy customers', value: '10K+' },
    { label: 'Products listed', value: '500+' },
    { label: 'Cities delivered to', value: '120+' },
    { label: 'Avg. rating', value: '4.8/5' },
];

const VALUES = [
    {
        title: 'Quality first',
        desc: 'Every product is checked for quality before it reaches your doorstep.',
        icon: <path d="M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6z" />,
    },
    {
        title: 'Fast & reliable delivery',
        desc: 'We partner with trusted couriers to get your order to you quickly.',
        icon: (
            <path d="M3 7h11v8H3zM14 10h4l3 3v2h-7zM6 19a2 2 0 100-4 2 2 0 000 4zM17 19a2 2 0 100-4 2 2 0 000 4z" />
        ),
    },
    {
        title: 'Customer first',
        desc: 'Easy returns and a support team that actually helps.',
        icon: <path d="M12 2a10 10 0 100 20 10 10 0 000-20zM12 7v5l3 3" />,
    },
];

export default function AboutPage() {
    return (
        <div>
            <section className="relative overflow-hidden rounded-3xl bg-linear-to-br from-slate-900 to-slate-700 px-8 py-16 text-center text-white sm:py-20">
                <p className="text-sm font-semibold uppercase tracking-widest text-slate-300">
                    About us
                </p>
                <h1 className="mt-3 text-white">
                    We're building a store people actually enjoy shopping at
                </h1>
                <p className="mx-auto mt-4 max-w-xl text-slate-300">
                    Standard Store started with a simple idea: make online
                    shopping straightforward, affordable, and dependable — no
                    gimmicks, just good products delivered well.
                </p>
            </section>

            <section className="stat-cards mt-12 sm:grid-cols-4">
                {STATS.map((s) => (
                    <div key={s.label} className="stat-card text-center">
                        <div className="value text-brand-600">{s.value}</div>
                        <div className="mt-1 text-sm text-slate-500">
                            {s.label}
                        </div>
                    </div>
                ))}
            </section>

            <section className="mt-16">
                <h2 className="text-center">What we stand for</h2>
                <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
                    {VALUES.map((v) => (
                        <div
                            key={v.title}
                            className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm"
                        >
                            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand-50 text-brand-600">
                                <svg
                                    width="22"
                                    height="22"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.8"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    {v.icon}
                                </svg>
                            </span>
                            <h3 className="mt-4">{v.title}</h3>
                            <p className="mt-2 text-sm text-slate-500">
                                {v.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="mt-16 rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm sm:p-12">
                <h2>Our story</h2>
                <p className="mx-auto mt-4 max-w-2xl text-slate-600">
                    We're a small team obsessed with getting the basics right —
                    accurate product listings, honest pricing, and orders that
                    arrive on time. Whether you're shopping for everyday
                    essentials or something special, we want Standard Store to
                    be the place you come back to.
                </p>
            </section>
        </div>
    );
}
