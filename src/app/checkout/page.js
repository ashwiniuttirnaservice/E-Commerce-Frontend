'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '../../lib/api';
import { openAtomCheckout } from '../../lib/atomCheckout';

const emptyAddress = {
    recipientName: '',
    phone: '',
    addressLine: '',
    city: '',
    state: '',
    postalCode: '',
};

export default function CheckoutPage() {
    const router = useRouter();
    const [cart, setCart] = useState(null);
    const [addresses, setAddresses] = useState([]);
    const [addressId, setAddressId] = useState('');
    const [newAddress, setNewAddress] = useState(emptyAddress);
    const [couponCode, setCouponCode] = useState('');
    const [discount, setDiscount] = useState(0);
    const [availableCoupons, setAvailableCoupons] = useState([]);
    const [paymentMethod, setPaymentMethod] = useState('cod');
    const [error, setError] = useState('');
    const [placing, setPlacing] = useState(false);

    useEffect(() => {
        api.get('/cart')
            .then(setCart)
            .catch((err) => setError(err.message));
        api.get('/addresses')
            .then((list) => {
                setAddresses(list);
                if (list.length) setAddressId(list[0]._id);
            })
            .catch(() => {});
        api.get('/coupons/active')
            .then(setAvailableCoupons)
            .catch(() => {});
    }, []);

    async function saveAddress(e) {
        e.preventDefault();
        try {
            const created = await api.post('/addresses', newAddress);
            setAddresses((prev) => [created, ...prev]);
            setAddressId(created._id);
            setNewAddress(emptyAddress);
        } catch (err) {
            setError(err.message);
        }
    }

    async function applyCoupon() {
        try {
            const result = await api.post('/coupons/validate', {
                code: couponCode,
                subtotal: cart.subtotal,
            });
            setDiscount(result.discount || 0);
        } catch (err) {
            setError(err.message);
            setDiscount(0);
        }
    }

    async function placeOrder() {
        setPlacing(true);
        setError('');
        try {
            const order = await api.post('/orders', {
                addressId,
                paymentMethod,
                couponCode,
            });

            if (paymentMethod === 'cod') {
                router.push(`/my-orders?placed=${order._id}`);
                return;
            }

            // Online: get an ATOM token for this order, then hand off to the hosted checkout widget.
            const intent = await api.post(
                `/payments/online/${order._id}/initiate`,
                {},
            );
            await openAtomCheckout(intent);
            // ATOM's widget takes over the page from here; on completion it posts
            // back to our backend, which redirects the browser to /my-orders.
        } catch (err) {
            setError(err.message);
            setPlacing(false);
        }
    }

    if (!cart) return <p className="text-slate-500">Loading...</p>;

    const total = Math.max(0, cart.subtotal - discount);

    return (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[2fr_1fr]">
            <div>
                <h1>Checkout</h1>

                <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
                    <h3>Delivery address</h3>
                    <div className="mt-3 flex flex-col gap-2">
                        {addresses.map((a) => (
                            <label
                                key={a._id}
                                className={`flex cursor-pointer items-start gap-3 rounded-lg border p-3 text-sm transition ${
                                    addressId === a._id
                                        ? 'border-brand-500 bg-brand-50'
                                        : 'border-slate-200 hover:bg-slate-50'
                                }`}
                            >
                                <input
                                    className="mt-1"
                                    type="radio"
                                    name="address"
                                    checked={addressId === a._id}
                                    onChange={() => setAddressId(a._id)}
                                />
                                <span>
                                    {a.recipientName}, {a.addressLine}, {a.city}
                                    , {a.state} {a.postalCode} ({a.phone})
                                </span>
                            </label>
                        ))}
                        {addresses.length === 0 && (
                            <p className="text-sm text-slate-400">
                                No saved addresses yet — add one below.
                            </p>
                        )}
                    </div>

                    <details className="mt-4">
                        <summary className="cursor-pointer text-sm font-semibold text-brand-600">
                            + Add a new address
                        </summary>
                        <form
                            onSubmit={saveAddress}
                            className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2"
                        >
                            {[
                                'recipientName',
                                'phone',
                                'addressLine',
                                'city',
                                'state',
                                'postalCode',
                            ].map((field) => (
                                <div className="form-field" key={field}>
                                    <label>{field}</label>
                                    <input
                                        className="input"
                                        value={newAddress[field]}
                                        onChange={(e) =>
                                            setNewAddress({
                                                ...newAddress,
                                                [field]: e.target.value,
                                            })
                                        }
                                        required
                                    />
                                </div>
                            ))}
                            <button
                                className="btn secondary sm:col-span-2"
                                type="submit"
                            >
                                Save address
                            </button>
                        </form>
                    </details>
                </div>

                <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
                    <h3>Payment method</h3>
                    <div className="mt-3 flex flex-col gap-2">
                        <label
                            className={`flex cursor-pointer items-center gap-3 rounded-lg border p-3 text-sm transition ${
                                paymentMethod === 'cod'
                                    ? 'border-brand-500 bg-brand-50'
                                    : 'border-slate-200 hover:bg-slate-50'
                            }`}
                        >
                            <input
                                type="radio"
                                name="paymentMethod"
                                checked={paymentMethod === 'cod'}
                                onChange={() => setPaymentMethod('cod')}
                            />
                            Cash on Delivery
                        </label>
                        <label
                            className={`flex cursor-pointer items-center gap-3 rounded-lg border p-3 text-sm transition ${
                                paymentMethod === 'online'
                                    ? 'border-brand-500 bg-brand-50'
                                    : 'border-slate-200 hover:bg-slate-50'
                            }`}
                        >
                            <input
                                type="radio"
                                name="paymentMethod"
                                checked={paymentMethod === 'online'}
                                onChange={() => setPaymentMethod('online')}
                            />
                            Pay online (cards / UPI / netbanking)
                        </label>
                    </div>
                </div>

                <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
                    <h3>Coupon</h3>
                    {availableCoupons.length > 0 && (
                        <div className="mt-3 flex flex-col gap-2">
                            {availableCoupons.map((c) => (
                                <button
                                    key={c._id}
                                    type="button"
                                    onClick={() => setCouponCode(c.code)}
                                    className={`flex items-center justify-between rounded-lg border p-3 text-left text-sm transition ${
                                        couponCode === c.code
                                            ? 'border-brand-500 bg-brand-50'
                                            : 'border-slate-200 hover:bg-slate-50'
                                    }`}
                                >
                                    <span>
                                        <span className="font-semibold">
                                            {c.code}
                                        </span>{' '}
                                        —{' '}
                                        {c.discountType === 'percentage'
                                            ? `${c.discountValue}% off`
                                            : `₹${c.discountValue} off`}
                                        {c.minOrderAmount > 0
                                            ? ` on orders over ₹${c.minOrderAmount}`
                                            : ''}
                                    </span>
                                    <span className="text-xs text-slate-400">
                                        Valid till{' '}
                                        {new Date(
                                            c.endDate,
                                        ).toLocaleDateString()}
                                    </span>
                                </button>
                            ))}
                        </div>
                    )}
                    <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                        <input
                            className="input flex-1"
                            value={couponCode}
                            onChange={(e) => setCouponCode(e.target.value)}
                            placeholder="Coupon code"
                        />
                        <button
                            className="btn secondary"
                            onClick={applyCoupon}
                            type="button"
                        >
                            Apply
                        </button>
                    </div>
                </div>
            </div>

            <div className="h-fit rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
                <h3>Order summary</h3>
                <div className="mt-4 space-y-2 text-sm text-slate-600">
                    <p className="flex justify-between">
                        <span>Subtotal</span>
                        <span>₹{cart.subtotal}</span>
                    </p>
                    <p className="flex justify-between">
                        <span>Discount</span>
                        <span>-₹{discount}</span>
                    </p>
                    <p className="flex justify-between">
                        <span>Delivery</span>
                        <span>Free</span>
                    </p>
                </div>
                <h2 className="mt-4 flex justify-between border-t border-slate-200 pt-4">
                    <span>Total</span>
                    <span>₹{total}</span>
                </h2>
                {error && <p className="error-text mt-4">{error}</p>}
                <button
                    className="btn mt-4 w-full"
                    onClick={placeOrder}
                    disabled={!addressId || placing}
                >
                    {placing
                        ? 'Please wait…'
                        : paymentMethod === 'online'
                          ? 'Pay now'
                          : 'Place order'}
                </button>
            </div>
        </div>
    );
}
