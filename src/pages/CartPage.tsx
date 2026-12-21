import { Link } from 'react-router-dom';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { formatINR, getProductBySlug } from '../data/products';
import { useShopStore } from '../store/useShopStore';

export function CartPage() {
  const cart = useShopStore((s) => s.cart);
  const updateQuantity = useShopStore((s) => s.updateQuantity);
  const removeFromCart = useShopStore((s) => s.removeFromCart);

  const items = cart
    .map((item) => {
      const product = getProductBySlug(item.slug);
      return product ? { ...item, product } : null;
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  const subtotal = items.reduce((s, i) => s + i.product.price * i.quantity, 0);
  const savings = items.reduce(
    (s, i) => s + Math.max(0, i.product.regularPrice - i.product.price) * i.quantity,
    0
  );

  return (
    <div className="bg-white min-h-screen pb-24">
      <section className="bg-[#F0FDF4]/70 border-b border-[#DDE8DF] py-14">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <p className="text-xs uppercase tracking-[0.18em] text-[#166534] font-semibold">
            Shopping Bag
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#052E16] mt-2">
            Your Selected Millet Packs
          </h1>
        </div>
      </section>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pt-12">
        {items.length === 0 ? (
          <div className="py-20 text-center rounded-3xl bg-[#F0FDF4]/50 border border-[#DDE8DF] max-w-2xl mx-auto px-6">
            <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center mx-auto mb-5 shadow-xs">
              <ShoppingBag className="w-7 h-7 text-[#166534]" />
            </div>
            <h2 className="font-serif text-2xl text-[#052E16]">Your shopping bag is empty</h2>
            <p className="text-sm text-[#647067] mt-2 mb-6">
              Add dosa mixes, pongal, porridge, noodles, or curated combos to begin.
            </p>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#166534] hover:bg-[#052E16] text-white text-sm font-semibold transition-colors"
            >
              <span>Shop All Products</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8 space-y-4">
              {items.map(({ product, quantity }) => (
                <div
                  key={product.slug}
                  className="flex flex-col sm:flex-row items-start sm:items-center gap-5 p-5 rounded-3xl bg-[#F0FDF4]/45 border border-[#DDE8DF]"
                >
                  <Link
                    to={`/product/${product.slug}`}
                    className="w-24 h-24 rounded-2xl bg-white p-2 shrink-0 flex items-center justify-center"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-contain"
                    />
                  </Link>

                  <div className="flex-1 min-w-0">
                    <Link
                      to={`/product/${product.slug}`}
                      className="text-base font-semibold text-[#142B1C] hover:text-[#166534]"
                    >
                      {product.name}
                    </Link>
                    <p className="text-xs text-[#647067] mt-0.5">{product.weight}</p>
                    <div className="flex items-baseline gap-2 mt-2">
                      <span className="text-sm font-bold text-[#142B1C]">
                        {formatINR(product.price)}
                      </span>
                      {product.regularPrice > product.price && (
                        <span className="text-xs text-[#647067] line-through">
                          {formatINR(product.regularPrice)}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-4 self-end sm:self-center">
                    <div className="inline-flex items-center rounded-full bg-white border border-[#DDE8DF]">
                      <button
                        type="button"
                        onClick={() => updateQuantity(product.slug, quantity - 1)}
                        aria-label="Decrease quantity"
                        className="w-9 h-9 flex items-center justify-center text-[#142B1C] cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-8 text-center text-sm font-semibold">{quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(product.slug, quantity + 1)}
                        aria-label="Increase quantity"
                        className="w-9 h-9 flex items-center justify-center text-[#142B1C] cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="text-right min-w-[72px]">
                      <p className="text-base font-bold text-[#142B1C]">
                        {formatINR(product.price * quantity)}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeFromCart(product.slug)}
                      aria-label={`Remove ${product.name}`}
                      className="p-2 text-[#647067] hover:text-red-600 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <aside className="lg:col-span-4 rounded-3xl bg-[#F0FDF4]/60 border border-[#DDE8DF] p-7 space-y-5 sticky top-24">
              <h2 className="font-serif text-2xl font-semibold text-[#052E16]">Order Summary</h2>
              <div className="space-y-3 text-sm border-b border-[#DDE8DF] pb-4">
                <div className="flex justify-between">
                  <span className="text-[#647067]">Subtotal</span>
                  <span className="font-semibold text-[#142B1C]">{formatINR(subtotal)}</span>
                </div>
                {savings > 0 && (
                  <div className="flex justify-between text-[#166534] font-medium">
                    <span>Catalog Savings</span>
                    <span>−{formatINR(savings)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-[#647067]">Shipping</span>
                  <span className="text-xs text-[#647067]">Calculated at checkout</span>
                </div>
              </div>
              <div className="flex justify-between items-baseline">
                <span className="text-base font-bold text-[#142B1C]">Estimated Total</span>
                <span className="text-2xl font-bold text-[#052E16]">{formatINR(subtotal)}</span>
              </div>
              <Link
                to="/checkout"
                className="w-full py-3.5 px-6 rounded-full bg-[#166534] hover:bg-[#052E16] text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/shop"
                className="block text-center text-xs font-semibold text-[#166534] hover:underline"
              >
                Continue Shopping
              </Link>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
