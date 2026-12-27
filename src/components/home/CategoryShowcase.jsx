import Link from 'next/link';

// Full class names so Tailwind picks them up at build time.
const COLORS = [
    'bg-pastel-lilac',
    'bg-pastel-teal',
    'bg-pastel-green',
    'bg-pastel-pink',
];

/** Row of pastel cards, each with a title and a photo rising from the bottom. */
export default function CategoryShowcase({ cards }) {
    if (!cards.length) return null;

    return (
        <section
            aria-label="Shop by category"
            className="flex flex-wrap justify-center gap-3 sm:gap-5"
        >
            {cards.map((card, i) => (
                <Link
                    key={card.href}
                    href={card.href}
                    className={`wave-bg group flex w-[calc(50%-0.375rem)] flex-col overflow-hidden rounded-3xl shadow-md transition hover:-translate-y-1 hover:shadow-xl sm:w-[calc(50%-0.625rem)] lg:w-[calc(25%-0.9375rem)] ${COLORS[i % COLORS.length]}`}
                >
                    <h2 className="px-4 pt-4 text-lg sm:px-5 sm:text-2xl">
                        {card.title}
                    </h2>
                    <div className="mx-auto mt-4 aspect-square w-[78%] overflow-hidden rounded-t-full bg-white/50">
                        {card.image && (
                            <img
                                src={card.image}
                                alt=""
                                loading="lazy"
                                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                            />
                        )}
                    </div>
                </Link>
            ))}
        </section>
    );
}
