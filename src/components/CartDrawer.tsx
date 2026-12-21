import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus, ShoppingBag, Trash2, X, ArrowRight } from 'lucide-react';
import { formatINR, getProductBySlug } from '../data/products';
import { useShopStore } from '../store/useShopStore';

export function CartDrawer() {
  const cartOpen = useShopStore((s) => s.cartOpen);
  const setCartOpen = useShopStore((s) => s.setCartOpen);
  const cart = useShopStore((s) => s.cart);
  const updateQuantity = useShopStore((s) => s.updateQuantity);
  const removeFromCart = useShopStore((s) => s.removeFromCart);

  const detailedItems = cart
    .map((item) => {
      const product = getProductBySlug(item.slug);
      return product ? { ...item, product } : null;
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  const subtotal = detailedItems.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
  const savings = detailedItems.reduce(
    (sum, i) => sum + Math.max(0, i.product.regularPrice - i.product.price) * i.quantity,
    0
  );

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 z-[80] bg-[#052E16]/35 backdrop-blur-[2px]"
          />

          {/* Drawer */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Shopping Bag"
            className="fixed top-0 right-0 bottom-0 z-[90] w-full max-w-[430px] bg-white shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-[#DDE8DF] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-[#166534]" />
                <h2 className="font-serif text-xl font-semibold text-[#142B1C]">Your Bag</h2>
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#F0FDF4] text-[#166534]">
                  {detailedItems.reduce((s, i) => s + i.quantity, 0)} items
                </span>
              </div>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                aria-label="Close shopping bag"
                className="p-2 rounded-full text-[#647067] hover:bg-[#F0FDF4] hover:text-[#142B1C] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
              {detailedItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-[#F0FDF4] flex items-center justify-center mb-4">
                    <ShoppingBag className="w-7 h-7 text-[#166534]" />
                  </div>
                  <p className="font-serif text-xl text-[#142B1C] mb-2">Your bag is empty</p>
                  <p className="text-sm text-[#647067] max-w-xs mb-6">
                    Explore our 100% natural, gluten-free millet dosa mixes, pongal, porridge, and family combos.
                  </p>
                  <Link
                    to="/shop"
                    onClick={() => setCartOpen(false)}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#166534] text-white text-sm font-semibold hover:bg-[#052E16] transition-colors"
                  >
                    <span>Explore Products</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              ) : (
                detailedItems.map(({ product, quantity }) => (
                  <div
                    key={product.slug}
                    className="flex gap-4 p-3.5 rounded-2xl bg-[#F0FDF4]/45 border border-[#DDE8DF]/70"
                  >
                    <Link
                      to={`/product/${product.slug}`}
                      onClick={() => setCartOpen(false)}
                      className="w-20 h-20 rounded-xl bg-white p-1.5 shrink-0 flex items-center justify-center"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-contain"
                      />
                    </Link>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          to={`/product/${product.slug}`}
                          onClick={() => setCartOpen(false)}
                          className="text-sm font-semibold text-[#142B1C] hover:text-[#166534] leading-snug line-clamp-2"
                        >
                          {product.name}
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeFromCart(product.slug)}
                          aria-label={`Remove ${product.name}`}
                          className="p-1 text-[#647067] hover:text-red-600 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-xs text-[#647067] mt-0.5">{product.weight}</p>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center rounded-full bg-white border border-[#DDE8DF]">
                          <button
                            type="button"
                            onClick={() => updateQuantity(product.slug, quantity - 1)}
                            aria-label="Decrease quantity"
                            className="w-7 h-7 flex items-center justify-center text-[#142B1C] hover:text-[#166534] cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-7 text-center text-xs font-semibold text-[#142B1C]">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(product.slug, quantity + 1)}
                            aria-label="Increase quantity"
                            className="w-7 h-7 flex items-center justify-center text-[#142B1C] hover:text-[#166534] cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="text-right">
                          <p className="text-sm font-bold text-[#142B1C]">
                            {formatINR(product.price * quantity)}
                          </p>
                          {product.regularPrice > product.price && (
                            <p className="text-[11px] text-[#647067] line-through">
                              {formatINR(product.regularPrice * quantity)}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {detailedItems.length > 0 && (
              <div className="p-6 border-t border-[#DDE8DF] bg-[#F0FDF4]/40 space-y-4">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#647067]">Subtotal</span>
                    <span className="text-lg font-bold text-[#142B1C]">{formatINR(subtotal)}</span>
                  </div>
                  {savings > 0 && (
                    <div className="flex items-center justify-between text-xs text-[#166534] font-medium">
                      <span>Catalog savings</span>
                      <span>−{formatINR(savings)}</span>
                    </div>
                  )}
                  <p className="text-[11px] text-[#647067]">
                    Shipping charges are calculated upon order confirmation.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <Link
                    to="/cart"
                    onClick={() => setCartOpen(false)}
                    className="py-3 px-4 rounded-full border border-[#166534] text-[#166534] text-sm font-semibold text-center hover:bg-[#F0FDF4] transition-colors"
                  >
                    View Bag
                  </Link>
                  <Link
                    to="/checkout"
                    onClick={() => setCartOpen(false)}
                    className="py-3 px-4 rounded-full bg-[#166534] text-white text-sm font-semibold text-center hover:bg-[#052E16] transition-colors"
                  >
                    Checkout
                  </Link>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
