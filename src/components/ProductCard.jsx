import Link from 'next/link';

export default function ProductCard({ product }) {
    const discount = product.salePrice
        ? Math.round(100 - (product.salePrice / product.price) * 100)
        : 0;

    return (
        <Link
            href={`/products/${product.slug}`}
            className="product-card group relative"
        >
            {discount > 0 && (
                <span className="absolute left-5 top-5 z-10 rounded-full bg-rose-600 px-2 py-0.5 text-xs font-bold text-white">
                    -{discount}%
                </span>
            )}
            <img src={product.images?.[0] || ''} alt={product.name} />
            <h3>{product.name}</h3>
            <div className="price">
                {product.salePrice ? (
                    <>
                        <span className="sale">₹{product.salePrice}</span>
                        <span className="original">₹{product.price}</span>
                    </>
                ) : (
                    <span>₹{product.price}</span>
                )}
            </div>
        </Link>
    );
}
