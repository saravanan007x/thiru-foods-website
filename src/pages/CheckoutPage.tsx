import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Info, ShieldCheck } from 'lucide-react';
import { formatINR, getProductBySlug } from '../data/products';
import { useShopStore } from '../store/useShopStore';

interface CheckoutForm {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
}

export function CheckoutPage() {
  const cart = useShopStore((s) => s.cart);
  const items = cart
    .map((item) => {
      const product = getProductBySlug(item.slug);
      return product ? { ...item, product } : null;
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  const subtotal = items.reduce((s, i) => s + i.product.price * i.quantity, 0);

  const [form, setForm] = useState<CheckoutForm>({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: 'Chennai',
    state: 'Tamil Nadu',
    pincode: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof CheckoutForm, string>>>({});
  const [validatedDemo, setValidatedDemo] = useState(false);

  const validate = (): boolean => {
    const next: Partial<Record<keyof CheckoutForm, string>> = {};
    if (form.fullName.trim().length < 2) next.fullName = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      next.email = 'Please enter a valid email address.';
    if (!/^[6-9]\d{9}$/.test(form.phone.replace(/\D/g, '').slice(-10)))
      next.phone = 'Please enter a valid 10-digit Indian mobile number.';
    if (form.address.trim().length < 8) next.address = 'Please enter your complete street address.';
    if (form.city.trim().length < 2) next.city = 'Please enter your city.';
    if (form.state.trim().length < 2) next.state = 'Please enter your state.';
    if (!/^\d{6}$/.test(form.pincode.trim())) next.pincode = 'Please enter a valid 6-digit PIN code.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setValidatedDemo(true);
    }
  };

  const fieldClass = (hasErr?: string) =>
    `w-full px-4 py-3 rounded-xl bg-white border text-sm text-[#142B1C] focus:outline-none transition-colors ${
      hasErr ? 'border-red-500' : 'border-[#DDE8DF] focus:border-[#166534]'
    }`;

  return (
    <div className="bg-white min-h-screen pb-24">
      <section className="bg-[#F0FDF4]/70 border-b border-[#DDE8DF] py-12">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <Link
            to="/cart"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#166534] hover:underline mb-3"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Bag</span>
          </Link>
          <h1 className="font-serif text-4xl font-semibold text-[#052E16]">Checkout</h1>
        </div>
      </section>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pt-10">
        {items.length === 0 ? (
          <div className="py-16 text-center rounded-3xl bg-[#F0FDF4]/50 border border-[#DDE8DF] max-w-xl mx-auto px-6">
            <p className="font-serif text-2xl text-[#052E16]">Your bag is empty</p>
            <p className="text-sm text-[#647067] mt-2 mb-6">
              Please add products to your bag before proceeding to checkout.
            </p>
            <Link
              to="/shop"
              className="inline-flex px-6 py-3 rounded-full bg-[#166534] text-white text-sm font-semibold"
            >
              Browse Catalog
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Shipping Details Form */}
            <form onSubmit={handleSubmit} noValidate className="lg:col-span-7 space-y-6">
              <div className="rounded-3xl bg-[#F0FDF4]/45 border border-[#DDE8DF] p-6 sm:p-8 space-y-5">
                <h2 className="font-serif text-2xl font-semibold text-[#052E16]">
                  Delivery Information
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-[#142B1C] mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      className={fieldClass(errors.fullName)}
                      placeholder="Your full name"
                    />
                    {errors.fullName && <p className="text-xs text-red-600 mt-1">{errors.fullName}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#142B1C] mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className={fieldClass(errors.email)}
                      placeholder="you@example.com"
                    />
                    {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#142B1C] mb-1.5">
                      Mobile Number *
                    </label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className={fieldClass(errors.phone)}
                      placeholder="10-digit mobile number"
                    />
                    {errors.phone && <p className="text-xs text-red-600 mt-1">{errors.phone}</p>}
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-[#142B1C] mb-1.5">
                      Street Address *
                    </label>
                    <input
                      type="text"
                      value={form.address}
                      onChange={(e) => setForm({ ...form, address: e.target.value })}
                      className={fieldClass(errors.address)}
                      placeholder="House / Flat No., Street, Locality"
                    />
                    {errors.address && <p className="text-xs text-red-600 mt-1">{errors.address}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#142B1C] mb-1.5">
                      City *
                    </label>
                    <input
                      type="text"
                      value={form.city}
                      onChange={(e) => setForm({ ...form, city: e.target.value })}
                      className={fieldClass(errors.city)}
                    />
                    {errors.city && <p className="text-xs text-red-600 mt-1">{errors.city}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#142B1C] mb-1.5">
                      State *
                    </label>
                    <input
                      type="text"
                      value={form.state}
                      onChange={(e) => setForm({ ...form, state: e.target.value })}
                      className={fieldClass(errors.state)}
                    />
                    {errors.state && <p className="text-xs text-red-600 mt-1">{errors.state}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#142B1C] mb-1.5">
                      PIN Code *
                    </label>
                    <input
                      type="text"
                      maxLength={6}
                      value={form.pincode}
                      onChange={(e) => setForm({ ...form, pincode: e.target.value })}
                      className={fieldClass(errors.pincode)}
                      placeholder="600032"
                    />
                    {errors.pincode && <p className="text-xs text-red-600 mt-1">{errors.pincode}</p>}
                  </div>
                </div>
              </div>

              {validatedDemo && (
                <div
                  role="status"
                  className="p-6 rounded-3xl bg-[#F0FDF4] border border-[#166534] space-y-2"
                >
                  <div className="flex items-center gap-2 text-[#166534] font-bold text-sm">
                    <Info className="w-5 h-5" />
                    <span>Frontend Checkout Validated — Payment Integration Pending</span>
                  </div>
                  <p className="text-sm text-[#142B1C] leading-relaxed">
                    Your shipping details and order summary have passed validation. No payment has
                    been charged and no order has been placed in this frontend demo. Live payment
                    gateway (Razorpay / UPI), shipping rate calculation, and order confirmation will
                    be connected during backend integration.
                  </p>
                </div>
              )}

              <button
                type="submit"
                className="w-full py-4 px-6 rounded-full bg-[#166534] hover:bg-[#052E16] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Validate Details &amp; Review Order
              </button>
            </form>

            {/* Summary */}
            <aside className="lg:col-span-5 rounded-3xl bg-[#F0FDF4]/60 border border-[#DDE8DF] p-7 space-y-5 sticky top-24">
              <h2 className="font-serif text-2xl font-semibold text-[#052E16]">Order Summary</h2>
              <div className="space-y-3 max-h-[340px] overflow-y-auto pr-1">
                {items.map(({ product, quantity }) => (
                  <div key={product.slug} className="flex items-center gap-3.5">
                    <div className="w-14 h-14 rounded-xl bg-white p-1.5 shrink-0 flex items-center justify-center">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-[#142B1C] line-clamp-1">
                        {product.name}
                      </p>
                      <p className="text-xs text-[#647067]">
                        Qty {quantity} · {product.weight}
                      </p>
                    </div>
                    <p className="text-sm font-bold text-[#142B1C]">
                      {formatINR(product.price * quantity)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-[#DDE8DF] space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#647067]">Subtotal</span>
                  <span className="font-semibold text-[#142B1C]">{formatINR(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#647067]">Shipping</span>
                  <span className="text-xs text-[#647067]">Calculated via live courier API</span>
                </div>
              </div>

              <div className="pt-3 border-t border-[#DDE8DF] flex justify-between items-baseline">
                <span className="text-base font-bold text-[#142B1C]">Total Payable</span>
                <span className="text-2xl font-bold text-[#052E16]">{formatINR(subtotal)}</span>
              </div>

              <div className="flex items-start gap-2.5 text-xs text-[#647067] pt-1">
                <ShieldCheck className="w-4 h-4 text-[#166534] shrink-0 mt-0.5" />
                <span>
                  Checkout UI is ready for live payment gateway and shipping backend integration.
                </span>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
