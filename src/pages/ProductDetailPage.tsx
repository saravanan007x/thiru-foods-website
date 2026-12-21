import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Check,
  Heart,
  Minus,
  Plus,
  RotateCw,
  ShieldCheck,
  ShoppingBag,
  ZoomIn,
} from 'lucide-react';
import { formatINR, getProductBySlug, PRODUCTS } from '../data/products';
import { useShopStore } from '../store/useShopStore';
import { ProductCard } from '../components/ProductCard';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const product = slug ? getProductBySlug(slug) : undefined;

  const addToCart = useShopStore((s) => s.addToCart);
  const toggleWishlist = useShopStore((s) => s.toggleWishlist);
  const wishlist = useShopStore((s) => s.wishlist);

  const [selectedImgIdx, setSelectedImgIdx] = useState(0);
  const [qty, setQty] = useState(1);
  const [zoomPos, setZoomPos] = useState<{ x: number; y: number } | null>(null);
  const [activeTab, setActiveTab] = useState<'overview' | 'details' | 'preparation'>('overview');
  const [showBackPack, setShowBackPack] = useState(false);

  useEffect(() => {
    setSelectedImgIdx(0);
    setQty(1);
    setShowBackPack(false);
    setActiveTab('overview');
  }, [slug]);

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center space-y-4">
        <h1 className="font-serif text-3xl text-[#052E16]">Product not found</h1>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#166534] text-white text-sm font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Shop</span>
        </Link>
      </div>
    );
  }

  const wishlisted = wishlist.includes(product.slug);
  const gallery = product.gallery.length > 0 ? product.gallery : [product.image];
  const displayImage =
    showBackPack && product.backTransparentImage
      ? product.backTransparentImage
      : gallery[selectedImgIdx] || product.image;

  const related = PRODUCTS.filter(
    (p) => p.slug !== product.slug && p.category === product.category
  ).slice(0, 4);

  const handleAddToCart = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    addToCart(product.slug, qty, {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
      image: product.image,
    });
  };

  const handleBuyNow = () => {
    addToCart(product.slug, qty);
    navigate('/checkout');
  };

  const handleZoomMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomPos({ x, y });
  };

  return (
    <div className="bg-white min-h-screen pb-24">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pt-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#647067] mb-8">
          <Link to="/" className="hover:text-[#166534]">
            Home
          </Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-[#166534]">
            Shop
          </Link>
          <span>/</span>
          <span className="text-[#142B1C] font-medium line-clamp-1">{product.name}</span>
        </nav>

        {/* Main PDP Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Left: Gallery & Interactive Zoom */}
          <div className="lg:col-span-6 space-y-4">
            <div
              onMouseMove={handleZoomMove}
              onMouseLeave={() => setZoomPos(null)}
              className="relative aspect-square rounded-[2rem] bg-[#F0FDF4] border border-[#DDE8DF]/80 overflow-hidden flex items-center justify-center p-8 cursor-zoom-in"
            >
              <img
                src={displayImage}
                alt={product.name}
                className="w-full h-full object-contain transition-transform duration-200 ease-out"
                style={
                  zoomPos
                    ? {
                        transform: 'scale(1.65)',
                        transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
                      }
                    : undefined
                }
              />

              <div className="pointer-events-none absolute bottom-4 left-4 px-3 py-1.5 rounded-full bg-white/90 text-[11px] font-semibold text-[#142B1C] inline-flex items-center gap-1.5">
                <ZoomIn className="w-3.5 h-3.5 text-[#166534]" />
                <span>Hover to zoom</span>
              </div>

              {product.backTransparentImage && (
                <button
                  type="button"
                  onClick={() => setShowBackPack((b) => !b)}
                  className="absolute bottom-4 right-4 px-3.5 py-2 rounded-full bg-white hover:bg-[#166534] text-[#142B1C] hover:text-white text-xs font-semibold shadow-sm inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <RotateCw className="w-3.5 h-3.5" />
                  <span>{showBackPack ? 'Show Gallery' : 'View Back Pack'}</span>
                </button>
              )}
            </div>

            {/* Thumbnails */}
            {gallery.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-1">
                {gallery.map((src, idx) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => {
                      setShowBackPack(false);
                      setSelectedImgIdx(idx);
                    }}
                    className={`w-20 h-20 rounded-2xl bg-[#F0FDF4] p-2 shrink-0 border-2 transition-all cursor-pointer ${
                      !showBackPack && selectedImgIdx === idx
                        ? 'border-[#166534] shadow-xs'
                        : 'border-transparent hover:border-[#DDE8DF]'
                    }`}
                  >
                    <img
                      src={src}
                      alt={`${product.name} view ${idx + 1}`}
                      className="w-full h-full object-contain"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Purchase & Details */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-[#F0FDF4] text-[#166534] text-xs font-semibold">
                  {product.weight}
                </span>
                {product.discountPercent > 0 && (
                  <span className="px-3 py-1 rounded-full bg-[#166534] text-white text-xs font-bold">
                    Save {product.discountPercent}%
                  </span>
                )}
                <span className="text-xs font-semibold text-[#166534]">
                  {product.inStock ? '● In Stock' : 'Out of Stock'}
                </span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold text-[#052E16] leading-[1.12]">
                {product.name}
              </h1>

              <div className="flex items-baseline gap-3 pt-1">
                <span className="text-3xl font-bold text-[#142B1C]">{formatINR(product.price)}</span>
                {product.regularPrice > product.price && (
                  <span className="text-lg text-[#647067] line-through">
                    {formatINR(product.regularPrice)}
                  </span>
                )}
                <span className="text-xs text-[#647067]">Inclusive of all taxes</span>
              </div>

              <p className="text-base text-[#647067] leading-relaxed pt-1">
                {product.shortDescription}
              </p>
            </div>

            {/* Combo Contents (if combo) */}
            {product.comboItems.length > 0 && (
              <div className="p-5 rounded-2xl bg-[#F0FDF4]/70 border border-[#DDE8DF] space-y-2.5">
                <p className="text-xs uppercase tracking-[0.14em] text-[#166534] font-bold">
                  Included in this Combo ({product.comboItems.length} Packs)
                </p>
                <ul className="space-y-1.5">
                  {product.comboItems.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-[#142B1C]">
                      <Check className="w-4 h-4 text-[#166534] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Quantity & CTA Buttons */}
            <div className="space-y-3 pt-2">
              <div className="flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center rounded-full border border-[#DDE8DF] bg-[#F0FDF4]/40">
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-11 h-12 flex items-center justify-center text-[#142B1C] cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-9 text-center text-sm font-bold">{qty}</span>
                  <button
                    type="button"
                    onClick={() => setQty((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="w-11 h-12 flex items-center justify-center text-[#142B1C] cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAddToCart}
                  className="flex-1 min-w-[180px] h-12 px-6 rounded-full bg-[#166534] hover:bg-[#052E16] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Bag</span>
                </button>

                <button
                  type="button"
                  onClick={handleBuyNow}
                  className="h-12 px-6 rounded-full bg-[#052E16] hover:bg-[#166534] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  Buy Now
                </button>

                <button
                  type="button"
                  onClick={() => toggleWishlist(product.slug)}
                  aria-label="Toggle wishlist"
                  className={`w-12 h-12 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
                    wishlisted
                      ? 'bg-[#F0FDF4] border-[#166534] text-[#166534]'
                      : 'border-[#DDE8DF] text-[#647067] hover:text-[#166534]'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${wishlisted ? 'fill-[#166534]' : ''}`} />
                </button>
              </div>
            </div>

            {/* Authentic Product Assurance */}
            <div className="flex flex-wrap items-center gap-5 py-4 border-y border-[#DDE8DF] text-xs text-[#647067]">
              <span className="inline-flex items-center gap-1.5 font-medium text-[#142B1C]">
                <ShieldCheck className="w-4 h-4 text-[#166534]" />
                100% Natural Ingredients
              </span>
              <span className="inline-flex items-center gap-1.5 font-medium text-[#142B1C]">
                <ShieldCheck className="w-4 h-4 text-[#166534]" />
                Gluten-Free &amp; Chemical-Free
              </span>
              <span className="inline-flex items-center gap-1.5 font-medium text-[#142B1C]">
                <ShieldCheck className="w-4 h-4 text-[#166534]" />
                Crafted in Chennai
              </span>
            </div>

            {/* Product Details Tabs */}
            <div className="space-y-4">
              <div className="flex gap-2 border-b border-[#DDE8DF] pb-3">
                {[
                  { id: 'overview', label: 'Description' },
                  { id: 'details', label: 'Ingredients & Nutrition' },
                  { id: 'preparation', label: 'Preparation' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id as typeof activeTab)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                      activeTab === tab.id
                        ? 'bg-[#166534] text-white'
                        : 'bg-[#F0FDF4] text-[#142B1C] hover:bg-[#DDE8DF]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {activeTab === 'overview' && (
                <div className="space-y-3 text-sm text-[#647067] leading-relaxed">
                  {product.description.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                  {product.highlights.length > 0 && (
                    <ul className="space-y-2 pt-2">
                      {product.highlights.map((h, i) => (
                        <li key={i} className="flex items-start gap-2 text-[#142B1C]">
                          <Check className="w-4 h-4 text-[#166534] shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}

              {activeTab === 'details' && (
                <div className="space-y-3 text-sm text-[#647067] leading-relaxed">
                  {product.ingredients.length > 0 ? (
                    <ul className="list-disc pl-5 space-y-1 text-[#142B1C]">
                      {product.ingredients.map((ing, i) => (
                        <li key={i}>{ing}</li>
                      ))}
                    </ul>
                  ) : (
                    <p>
                      Crafted by Thiru Foods (Meythamil Naturals Private Limited) using 100% natural
                      millet ingredients without artificial preservatives or chemical additives.
                    </p>
                  )}
                  <p className="p-4 rounded-2xl bg-[#F0FDF4] text-xs text-[#142B1C] border border-[#DDE8DF]">
                    <strong>Nutritional Information:</strong> For exact per-100g printed nutritional
                    values, batch details, and allergen declarations, please inspect the original
                    back-of-pack product photographs in the image gallery above.
                  </p>
                </div>
              )}

              {activeTab === 'preparation' && (
                <div className="space-y-3 text-sm text-[#647067] leading-relaxed">
                  {product.preparation.length > 0 ? (
                    <ol className="list-decimal pl-5 space-y-2 text-[#142B1C]">
                      {product.preparation.map((step, i) => (
                        <li key={i}>{step}</li>
                      ))}
                    </ol>
                  ) : (
                    <p>
                      Please follow the printed easy-to-cook preparation steps shown on the original
                      packaging gallery photos for best texture and flavor. Store in a cool, dry
                      place in an airtight container after opening.
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <section className="mt-24 pt-14 border-t border-[#DDE8DF]">
            <div className="flex items-end justify-between mb-8">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-[#166534] font-semibold">
                  You May Also Like
                </p>
                <h2 className="font-serif text-3xl font-semibold text-[#052E16] mt-1">
                  Related Millet Products
                </h2>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map((item) => (
                <ProductCard key={item.slug} product={item} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
