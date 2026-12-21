import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Minus, Plus, ShoppingBag, X, ArrowRight } from 'lucide-react';
import { formatINR, getProductBySlug } from '../data/products';
import { useShopStore } from '../store/useShopStore';

export function QuickViewModal() {
  const quickViewSlug = useShopStore((s) => s.quickViewSlug);
  const setQuickViewSlug = useShopStore((s) => s.setQuickViewSlug);
  const addToCart = useShopStore((s) => s.addToCart);
  const toggleWishlist = useShopStore((s) => s.toggleWishlist);
  const wishlist = useShopStore((s) => s.wishlist);

  const [qty, setQty] = useState(1);
  const product = quickViewSlug ? getProductBySlug(quickViewSlug) : undefined;
  const wishlisted = product ? wishlist.includes(product.slug) : false;

  const handleAdd = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!product) return;
    const rect = e.currentTarget.getBoundingClientRect();
    addToCart(product.slug, qty, {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
      image: product.image,
    });
    setQty(1);
    setQuickViewSlug(null);
  };

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setQuickViewSlug(null)}
          className="fixed inset-0 z-[95] bg-[#052E16]/45 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl bg-white rounded-3xl border border-[#DDE8DF] shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2"
          >
            <button
              type="button"
              onClick={() => setQuickViewSlug(null)}
              aria-label="Close quick view"
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/90 text-[#142B1C] hover:bg-[#F0FDF4] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Stage */}
            <div className="bg-[#F0FDF4] p-8 flex items-center justify-center min-h-[280px]">
              <img
                src={product.image}
                alt={product.name}
                className="max-h-[300px] w-auto object-contain drop-shadow-[0_14px_24px_rgba(5,46,22,0.12)]"
              />
            </div>

            {/* Info */}
            <div className="p-6 sm:p-8 flex flex-col justify-between gap-5">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#166534] uppercase tracking-[0.12em]">
                  <span>{product.weight}</span>
                  {product.discountPercent > 0 && (
                    <span className="px-2 py-0.5 rounded-full bg-[#F0FDF4] text-[#166534]">
                      Save {product.discountPercent}%
                    </span>
                  )}
                </div>

                <h3 className="font-serif text-2xl font-semibold text-[#142B1C] leading-snug">
                  {product.name}
                </h3>

                <div className="flex items-baseline gap-2.5">
                  <span className="text-2xl font-bold text-[#142B1C]">{formatINR(product.price)}</span>
                  {product.regularPrice > product.price && (
                    <span className="text-sm text-[#647067] line-through">
                      {formatINR(product.regularPrice)}
                    </span>
                  )}
                </div>

                <p className="text-sm text-[#647067] leading-relaxed line-clamp-4">
                  {product.shortDescription}
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="inline-flex items-center rounded-full border border-[#DDE8DF] bg-[#F0FDF4]/40">
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      className="w-9 h-10 flex items-center justify-center text-[#142B1C] cursor-pointer"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-8 text-center text-sm font-semibold">{qty}</span>
                    <button
                      type="button"
                      onClick={() => setQty((q) => q + 1)}
                      className="w-9 h-10 flex items-center justify-center text-[#142B1C] cursor-pointer"
                      aria-label="Increase quantity"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleAdd}
                    className="flex-1 py-3 px-5 rounded-full bg-[#166534] hover:bg-[#052E16] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add to Bag</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleWishlist(product.slug)}
                    aria-label="Toggle wishlist"
                    className={`p-3 rounded-full border transition-colors cursor-pointer ${
                      wishlisted
                        ? 'bg-[#F0FDF4] border-[#166534] text-[#166534]'
                        : 'border-[#DDE8DF] text-[#647067] hover:text-[#166534]'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${wishlisted ? 'fill-[#166534]' : ''}`} />
                  </button>
                </div>

                <Link
                  to={`/product/${product.slug}`}
                  onClick={() => setQuickViewSlug(null)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#166534] hover:text-[#052E16]"
                >
                  <span>View full packaging &amp; details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
