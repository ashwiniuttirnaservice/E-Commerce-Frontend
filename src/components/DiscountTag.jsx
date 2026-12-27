/** Crimson price-tag shaped "N% OFF" label. */
export default function DiscountTag({ percent, className = '' }) {
    return (
        <span
            className={`inline-flex -rotate-4 items-center gap-1.5 rounded-r-md bg-sale py-1 pl-3 pr-2 text-sm font-bold leading-none text-white [clip-path:polygon(0_50%,0.55rem_0,100%_0,100%_100%,0.55rem_100%)] ${className}`}
        >
            <span
                aria-hidden="true"
                className="h-1 w-1 rounded-full bg-white"
            />
            {percent}%<span className="text-[10px]">OFF</span>
        </span>
    );
}
