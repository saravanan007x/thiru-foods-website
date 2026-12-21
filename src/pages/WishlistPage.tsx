import { Link } from 'react-router-dom';
import { ArrowRight, Heart } from 'lucide-react';
import { getProductBySlug } from '../data/products';
import { useShopStore } from '../store/useShopStore';
import { ProductCard } from '../components/ProductCard';

export function WishlistPage() {
  const wishlist = useShopStore((s) => s.wishlist);
  const products = wishlist
    .map((slug) => getProductBySlug(slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div className="bg-white min-h-screen pb-24">
      <section className="bg-[#F0FDF4]/70 border-b border-[#DDE8DF] py-14">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <p className="text-xs uppercase tracking-[0.18em] text-[#166534] font-semibold">
            Saved Items
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#052E16] mt-2">
            Your Wishlist
          </h1>
        </div>
      </section>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pt-12">
        {products.length === 0 ? (
          <div className="py-20 text-center rounded-3xl bg-[#F0FDF4]/50 border border-[#DDE8DF] max-w-2xl mx-auto px-6">
            <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center mx-auto mb-5 shadow-xs">
              <Heart className="w-7 h-7 text-[#166534]" />
            </div>
            <h2 className="font-serif text-2xl text-[#052E16]">No saved items yet</h2>
            <p className="text-sm text-[#647067] mt-2 mb-6">
              Tap the heart icon on any Thiru Foods product to keep it here for quick shopping.
            </p>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#166534] hover:bg-[#052E16] text-white text-sm font-semibold transition-colors"
            >
              <span>Browse Products</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-10">
            {products.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
