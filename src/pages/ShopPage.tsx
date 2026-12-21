import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { CATEGORIES, PRODUCTS, type StoreCategorySlug } from '../data/products';
import { ProductCard } from '../components/ProductCard';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'discount';
type PriceBand = 'all' | 'under-200' | '200-500' | 'above-500';

export function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQ = searchParams.get('q') ?? '';
  const initialCat = (searchParams.get('category') as StoreCategorySlug | 'all') || 'all';

  const [query, setQuery] = useState(initialQ);
  const [category, setCategory] = useState<StoreCategorySlug | 'all'>(initialCat);
  const [priceBand, setPriceBand] = useState<PriceBand>('all');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [inStockOnly, setInStockOnly] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      if (category !== 'all' && p.category !== category) return false;
      if (inStockOnly && !p.inStock) return false;
      if (priceBand === 'under-200' && p.price >= 200) return false;
      if (priceBand === '200-500' && (p.price < 200 || p.price > 500)) return false;
      if (priceBand === 'above-500' && p.price <= 500) return false;
      if (q) {
        const match =
          p.name.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q));
        if (!match) return false;
      }
      return true;
    });

    const sorted = [...list];
    if (sortBy === 'price-asc') sorted.sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') sorted.sort((a, b) => b.price - a.price);
    if (sortBy === 'discount') sorted.sort((a, b) => b.discountPercent - a.discountPercent);
    return sorted;
  }, [query, category, priceBand, sortBy, inStockOnly]);

  const clearFilters = () => {
    setQuery('');
    setCategory('all');
    setPriceBand('all');
    setSortBy('featured');
    setInStockOnly(false);
    setSearchParams({});
  };

  return (
    <div className="bg-white min-h-screen pb-24">
      {/* Page Header */}
      <section className="bg-[#F0FDF4]/70 border-b border-[#DDE8DF] py-14 sm:py-16">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <p className="text-xs uppercase tracking-[0.18em] text-[#166534] font-semibold">
            Official Catalog
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#052E16] mt-2">
            Shop All Millet Foods
          </h1>
          <p className="text-base text-[#647067] mt-3 max-w-2xl">
            Every product below is sourced from Thiru Foods’ verified catalog — 100% natural,
            gluten-free, and ready to cook.
          </p>
        </div>
      </section>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pt-10">
        {/* Filter & Search Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-8 border-b border-[#DDE8DF]">
          {/* Search Input */}
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#647067] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search dosa mixes, pongal, noodles, combos..."
              className="w-full pl-11 pr-10 py-3 rounded-full bg-[#F0FDF4]/60 border border-[#DDE8DF] text-sm text-[#142B1C] placeholder:text-[#647067] focus:outline-none focus:border-[#166534] transition-colors"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#647067] hover:text-[#142B1C] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Controls */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#647067]">
              <SlidersHorizontal className="w-4 h-4 text-[#166534]" />
              <span>Price:</span>
            </div>
            <select
              value={priceBand}
              onChange={(e) => setPriceBand(e.target.value as PriceBand)}
              aria-label="Filter by price"
              className="px-4 py-2.5 rounded-full bg-white border border-[#DDE8DF] text-xs font-semibold text-[#142B1C] focus:outline-none focus:border-[#166534] cursor-pointer"
            >
              <option value="all">All Prices</option>
              <option value="under-200">Under ₹200</option>
              <option value="200-500">₹200 – ₹500</option>
              <option value="above-500">Above ₹500 (Combos)</option>
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Sort products"
              className="px-4 py-2.5 rounded-full bg-white border border-[#DDE8DF] text-xs font-semibold text-[#142B1C] focus:outline-none focus:border-[#166534] cursor-pointer"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="discount">Highest Savings</option>
            </select>

            <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#F0FDF4]/60 border border-[#DDE8DF] text-xs font-semibold text-[#142B1C] cursor-pointer select-none">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
                className="accent-[#166534]"
              />
              <span>In Stock</span>
            </label>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center justify-between gap-4 py-6">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setCategory('all')}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                category === 'all'
                  ? 'bg-[#166534] text-white'
                  : 'bg-[#F0FDF4] text-[#142B1C] hover:bg-[#DDE8DF]'
              }`}
            >
              All Products ({PRODUCTS.length})
            </button>
            {CATEGORIES.map((c) => (
              <button
                key={c.slug}
                type="button"
                onClick={() => setCategory(c.slug)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                  category === c.slug
                    ? 'bg-[#166534] text-white'
                    : 'bg-[#F0FDF4] text-[#142B1C] hover:bg-[#DDE8DF]'
                }`}
              >
                {c.name}
              </button>
            ))}
          </div>

          <p className="text-xs text-[#647067] font-medium">
            Showing <span className="font-bold text-[#142B1C]">{filtered.length}</span> products
          </p>
        </div>

        {/* Product Grid */}
        {filtered.length === 0 ? (
          <div className="py-20 text-center rounded-3xl bg-[#F0FDF4]/50 border border-[#DDE8DF]">
            <p className="font-serif text-2xl text-[#052E16]">No matching products found</p>
            <p className="text-sm text-[#647067] mt-2 mb-6">
              Try adjusting your search or clearing active filters.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="px-6 py-2.5 rounded-full bg-[#166534] text-white text-sm font-semibold hover:bg-[#052E16] cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-10">
            {filtered.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
