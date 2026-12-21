import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Search, X } from 'lucide-react';
import { formatINR, PRODUCTS } from '../data/products';
import { useShopStore } from '../store/useShopStore';

export function SearchModal() {
  const searchOpen = useShopStore((s) => s.searchOpen);
  const setSearchOpen = useShopStore((s) => s.setSearchOpen);
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => inputRef.current?.focus(), 60);
    } else {
      setQuery('');
    }
  }, [searchOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSearchOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [setSearchOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 6);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q)) ||
        p.category.toLowerCase().includes(q)
    ).slice(0, 8);
  }, [query]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchOpen(false);
    navigate(`/shop?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <AnimatePresence>
      {searchOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[95] bg-[#052E16]/45 backdrop-blur-xs flex items-start justify-center pt-16 sm:pt-24 px-4"
          onClick={() => setSearchOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-[#DDE8DF] overflow-hidden"
          >
            <form onSubmit={handleSubmit} className="flex items-center gap-3 px-5 py-4 border-b border-[#DDE8DF]">
              <Search className="w-5 h-5 text-[#166534] shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search dosa mixes, pongal, porridge, noodles, combos..."
                className="flex-1 text-base text-[#142B1C] placeholder:text-[#647067] outline-none bg-transparent"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="p-2 rounded-full text-[#647067] hover:bg-[#F0FDF4] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </form>

            <div className="p-5 max-h-[65vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-3">
                <p className="text-xs uppercase tracking-[0.14em] text-[#647067] font-semibold">
                  {query.trim() ? `Matches (${results.length})` : 'Popular Products'}
                </p>
                {query.trim() && (
                  <button
                    type="button"
                    onClick={handleSubmit}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#166534] hover:underline cursor-pointer"
                  >
                    <span>View in Shop</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {results.length === 0 ? (
                <p className="text-sm text-[#647067] py-8 text-center">
                  No products found matching “{query}”. Try searching for dosa, pongal, millet, or combo.
                </p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {results.map((product) => (
                    <Link
                      key={product.slug}
                      to={`/product/${product.slug}`}
                      onClick={() => setSearchOpen(false)}
                      className="flex items-center gap-3.5 p-2.5 rounded-2xl hover:bg-[#F0FDF4] transition-colors group"
                    >
                      <div className="w-14 h-14 rounded-xl bg-[#F0FDF4] group-hover:bg-white p-1.5 shrink-0 flex items-center justify-center">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#142B1C] group-hover:text-[#166534] line-clamp-1">
                          {product.name}
                        </p>
                        <p className="text-xs text-[#647067]">
                          {product.weight} · <span className="font-semibold text-[#142B1C]">{formatINR(product.price)}</span>
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
