import DealCountdown from './DealCountdown';
import ProductTile from './ProductTile';

/** Full-width green band: sticker-style heading beside up to three deals. */
export default function DealsBand({ products }) {
    if (!products.length) return null;

    return (
        <section
            id="deals"
            aria-labelledby="deals-title"
            className="wave-bg bg-pastel-green py-10 sm:py-14"
        >
            <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-5 lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-14">
                <div className="text-center lg:text-left">
                    <h2
                        id="deals-title"
                        className="inline-block -rotate-3 rounded-2xl bg-sun px-5 py-3 font-sans text-4xl font-bold leading-none sm:text-5xl"
                    >
                        Deals <span className="text-2xl">of the</span> Day
                    </h2>
                    <p className="mb-3 mt-5 text-slate-800">
                        Today&apos;s biggest price drops, picked from across the
                        store.
                    </p>
                    <DealCountdown />
                </div>
                <div className="no-scrollbar flex snap-x gap-4 overflow-x-auto py-1 lg:grid lg:grid-cols-3">
                    {products.slice(0, 3).map((p) => (
                        <div
                            key={p._id}
                            className="w-52 shrink-0 snap-start sm:w-60 lg:w-auto"
                        >
                            <ProductTile product={p} />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
