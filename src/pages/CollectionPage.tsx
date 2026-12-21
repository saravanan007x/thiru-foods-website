import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { CATEGORIES, getProductsByCategory, type StoreCategorySlug } from '../data/products';
import { ProductCard } from '../components/ProductCard';

export function CollectionPage() {
  const { categorySlug } = useParams<{ categorySlug: StoreCategorySlug }>();
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');

  const meta = CATEGORIES.find((c) => c.slug === categorySlug);
  const products = useMemo(() => {
    if (!meta) return [];
    const list = [...getProductsByCategory(meta.slug)];
    if (sortBy === 'price-asc') list.sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') list.sort((a, b) => b.price - a.price);
    return list;
  }, [meta, sortBy]);

  if (!meta) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center space-y-4">
        <h1 className="font-serif text-3xl text-[#052E16]">Collection not found</h1>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#166534] text-white text-sm font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Shop</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen pb-24">
      <section className="bg-[#F0FDF4]/70 border-b border-[#DDE8DF] py-14 sm:py-16">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-8">
          <div className="lg:col-span-7 space-y-3">
            <Link
              to="/shop"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#166534] hover:underline"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All Products</span>
            </Link>
            <p className="text-xs uppercase tracking-[0.18em] text-[#166534] font-semibold">
              {meta.eyebrow}
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#052E16]">
              {meta.name}
            </h1>
            <p className="text-base text-[#647067] max-w-xl leading-relaxed">{meta.description}</p>
          </div>

          <div className="lg:col-span-5">
            <div className="aspect-[16/10] rounded-3xl overflow-hidden bg-white border border-[#DDE8DF]">
              <img
                src={meta.image}
                alt={meta.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pt-10">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8">
          <p className="text-sm text-[#647067]">
            <span className="font-bold text-[#142B1C]">{products.length}</span> verified products in{' '}
            {meta.name}
          </p>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            aria-label="Sort collection"
            className="px-4 py-2 rounded-full bg-white border border-[#DDE8DF] text-xs font-semibold text-[#142B1C] cursor-pointer"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-10">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}
