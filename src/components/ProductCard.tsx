import { Link } from 'react-router-dom';
import { Eye, Heart, ShoppingBag } from 'lucide-react';
import { formatINR, type Product } from '../data/products';
import { useShopStore } from '../store/useShopStore';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const addToCart = useShopStore((s) => s.addToCart);
  const toggleWishlist = useShopStore((s) => s.toggleWishlist);
  const wishlist = useShopStore((s) => s.wishlist);
  const setQuickViewSlug = useShopStore((s) => s.setQuickViewSlug);

  const wishlisted = wishlist.includes(product.slug);
  const hoverImage = product.gallery.length > 1 ? product.gallery[1] : null;

  const handleAdd = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    const rect = e.currentTarget.getBoundingClientRect();
    addToCart(product.slug, 1, {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
      image: product.image,
    });
  };

  return (
    <article className="group flex flex-col bg-white rounded-3xl transition-all duration-300 hover:-translate-y-1.5">
      {/* Soft Mint Product Stage */}
      <div className="relative aspect-[4/4.3] rounded-3xl bg-[#F0FDF4] overflow-hidden p-5 sm:p-6 flex items-center justify-center transition-shadow duration-300 group-hover:shadow-[0_18px_40px_rgba(5,46,22,0.09)]">
        <Link
          to={`/product/${product.slug}`}
          className="w-full h-full flex items-center justify-center relative"
          aria-label={product.name}
        >
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className={`w-full h-full object-contain transition-all duration-500 ${
              hoverImage
                ? 'group-hover:opacity-0 group-hover:scale-105'
                : 'group-hover:scale-[1.06]'
            }`}
          />
          {hoverImage && (
            <img
              src={hoverImage}
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="absolute inset-0 w-full h-full object-contain opacity-0 scale-95 transition-all duration-500 group-hover:opacity-100 group-hover:scale-105"
            />
          )}
        </Link>

        {/* Verified Discount Pill */}
        {product.discountPercent > 0 && (
          <span className="absolute top-3.5 left-3.5 px-2.5 py-1 rounded-full bg-white/95 text-[#166534] text-[11px] font-bold tracking-wide shadow-xs">
            {product.discountPercent}% OFF
          </span>
        )}

        {/* Quick Actions */}
        <div className="absolute top-3.5 right-3.5 flex flex-col gap-2">
          <button
            type="button"
            onClick={() => toggleWishlist(product.slug)}
            aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            className={`w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-xs transition-all cursor-pointer ${
              wishlisted
                ? 'bg-[#166534] text-white'
                : 'bg-white/90 text-[#142B1C] hover:bg-[#166534] hover:text-white'
            }`}
          >
            <Heart className={`w-4 h-4 ${wishlisted ? 'fill-white' : ''}`} />
          </button>

          <button
            type="button"
            onClick={() => setQuickViewSlug(product.slug)}
            aria-label={`Quick view ${product.name}`}
            className="w-9 h-9 rounded-full bg-white/90 text-[#142B1C] hover:bg-[#166534] hover:text-white flex items-center justify-center opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 cursor-pointer"
          >
            <Eye className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Product Metadata */}
      <div className="pt-4 px-1 flex-1 flex flex-col justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#647067]">
            {product.weight}
          </p>
          <Link
            to={`/product/${product.slug}`}
            className="mt-1 block text-[15px] font-semibold text-[#142B1C] group-hover:text-[#166534] transition-colors leading-snug line-clamp-2"
          >
            {product.name}
          </Link>
        </div>

        <div className="flex items-center justify-between gap-2 pt-1">
          <div className="flex items-baseline gap-2">
            <span className="text-base font-bold text-[#142B1C]">{formatINR(product.price)}</span>
            {product.regularPrice > product.price && (
              <span className="text-xs text-[#647067] line-through">
                {formatINR(product.regularPrice)}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleAdd}
            disabled={!product.inStock}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#F0FDF4] text-[#166534] hover:bg-[#166534] hover:text-white text-xs font-semibold transition-colors duration-200 cursor-pointer disabled:opacity-50"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>{product.inStock ? 'Add' : 'Out'}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
