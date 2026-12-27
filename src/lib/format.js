const inr = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
});

/** Formats a number as Indian rupees, e.g. 1799 -> "₹1,799". */
export function formatPrice(value) {
    if (value === null || value === undefined || Number.isNaN(Number(value))) {
        return '';
    }
    return inr.format(Number(value));
}

/** The price a customer actually pays: salePrice when it is a real discount, else price. */
export function effectivePrice(product) {
    return product.salePrice && product.salePrice < product.price
        ? product.salePrice
        : product.price;
}

/** Whole-number discount percentage, or 0 when the product is not on sale. */
export function discountPercent(product) {
    if (!product.salePrice || product.salePrice >= product.price) return 0;
    return Math.round((1 - product.salePrice / product.price) * 100);
}
