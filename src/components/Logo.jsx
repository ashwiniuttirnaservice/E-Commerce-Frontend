import Image from 'next/image';
import logoFull from '../assets/logo-full.png';
import logoMark from '../assets/logo-mark.png';
import { projectConfig } from '../config/projectConfig';

/** Compact logo for headers: the SK mark with the company name beside it. */
export default function Logo({ className = '' }) {
    return (
        <span className={`inline-flex items-center gap-2 ${className}`}>
            <Image
                src={logoMark}
                alt=""
                sizes="72px"
                loading="eager"
                className="h-9 w-auto sm:h-11"
            />
            <span className="flex flex-col whitespace-nowrap leading-none">
                <span className="font-display text-base font-bold text-[#04264a] sm:text-lg">
                    {projectConfig.logo.text}
                </span>
                <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#8a6200]">
                    {projectConfig.logo.subtext}
                </span>
            </span>
        </span>
    );
}

/** Full stacked logo, for places with room to read it. */
export function LogoFull({ className = '' }) {
    return (
        <Image
            src={logoFull}
            alt={projectConfig.logo.alt}
            sizes="200px"
            className={`h-auto ${className}`}
        />
    );
}
