import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { projectConfig } from '../../config/projectConfig';
import { HIGHLIGHT_ICONS } from '../../lib/highlightIcons';

/** Full-width peach band: store promise, service badges and an About link. */
export default function TrustBadges({ badges }) {
    return (
        <section
            aria-labelledby="trust-title"
            className="wave-bg bg-pastel-peach py-12 text-center sm:py-16"
        >
            <div className="mx-auto max-w-7xl px-4 sm:px-5">
                <h2 id="trust-title" className="sm:text-3xl">
                    Why shop with {projectConfig.name}
                </h2>
                <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
                    {badges.map((b) => {
                        const Icon = HIGHLIGHT_ICONS[b.icon];
                        return (
                        <li
                            key={b.title}
                            className="flex flex-col items-center rounded-2xl bg-white/70 px-3 py-6"
                        >
                            {Icon && (
                                <Icon
                                    size={34}
                                    strokeWidth={1.5}
                                    className="text-accent-700"
                                />
                            )}
                            <p className="mt-3 text-sm font-semibold text-slate-900 sm:text-base">
                                {b.title}
                            </p>
                            <p className="text-xs text-slate-700 sm:text-sm">
                                {b.desc}
                            </p>
                        </li>
                        );
                    })}
                </ul>
                <Link
                    href="/about"
                    className="mt-8 inline-flex items-center gap-3 rounded-full bg-accent-700 py-2 pl-6 pr-2 font-semibold text-white transition hover:bg-accent-800"
                >
                    Read our story
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-accent-700">
                        <ArrowRight size={18} />
                    </span>
                </Link>
            </div>
        </section>
    );
}
