export default function ProductLoading() {
    return (
        <div className="full-bleed -mb-16 -mt-8 bg-white">
            <div
                role="status"
                className="mx-auto max-w-7xl animate-pulse px-4 pb-12 pt-4 sm:px-5 sm:pt-6"
            >
                <span className="sr-only">Loading product</span>
                <div className="h-5 w-56 rounded bg-slate-100" />
                <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8 lg:gap-14">
                    <div className="aspect-square rounded-2xl bg-slate-100" />
                    <div>
                        <div className="h-4 w-24 rounded bg-slate-100" />
                        <div className="mt-3 h-9 w-3/4 rounded bg-slate-100" />
                        <div className="mt-6 h-8 w-40 rounded bg-slate-100" />
                        <div className="mt-8 h-4 w-full rounded bg-slate-100" />
                        <div className="mt-2 h-4 w-2/3 rounded bg-slate-100" />
                        <div className="mt-8 h-12 w-full rounded-lg bg-slate-100" />
                    </div>
                </div>
            </div>
        </div>
    );
}
