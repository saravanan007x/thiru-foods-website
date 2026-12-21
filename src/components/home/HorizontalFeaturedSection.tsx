import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ShoppingBag } from 'lucide-react';
import { formatINR, PRODUCTS } from '../../data/products';
import { useShopStore } from '../../store/useShopStore';

gsap.registerPlugin(ScrollTrigger);

const FEATURED_SLUGS = [
  'multi-millet-dal-crispy-dosa-mix-300-gram',
  'finger-millet-rava-dosa-mix-300-gram',
  'little-millet-ghee-cashew-pongal-mix',
  'sprouted-finger-millet-porridge-mix-300-gram',
  'traditional-pearl-millet-moringa-leaves-dosa-mix-300-gram',
  'golden-bite-muesli-200-gram',
  'bcm-beetroot-carrot-millet-malt-250-gram',
  'barnyard-millet-pasta-200-gram',
];

export function HorizontalFeaturedSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const addToCart = useShopStore((s) => s.addToCart);

  const featuredProducts = FEATURED_SLUGS.map((slug) =>
    PRODUCTS.find((p) => p.slug === slug)
  ).filter((p): p is NonNullable<typeof p> => Boolean(p));

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      const getScrollAmount = () => -(track.scrollWidth - window.innerWidth + 120);

      const tween = gsap.to(track, {
        x: getScrollAmount,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top 15%',
          end: () => `+=${Math.max(600, track.scrollWidth - window.innerWidth + 160)}`,
          pin: true,
          scrub: 0.7,
          invalidateOnRefresh: true,
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 sm:py-24 bg-white overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-[#166534] font-semibold">
            Featured Collection
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#052E16] mt-2">
            Everyday Millet Favorites
          </h2>
        </div>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#166534] hover:text-[#052E16]"
        >
          <span>Shop All 23 Products</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Horizontal Rail — GSAP scroll-scrubbed on desktop, native swipe on mobile */}
      <div className="px-4 sm:px-6 lg:px-10 overflow-x-auto lg:overflow-visible snap-x snap-mandatory lg:snap-none pb-4 lg:pb-0">
        <div
          ref={trackRef}
          className="flex gap-6 w-max will-change-transform"
        >
          {featuredProducts.map((product) => (
            <article
              key={product.slug}
              className="snap-start w-[275px] sm:w-[320px] lg:w-[350px] shrink-0 group flex flex-col"
            >
              <Link
                to={`/product/${product.slug}`}
                className="relative aspect-[4/4.4] rounded-3xl bg-[#F0FDF4] p-7 flex items-center justify-center overflow-hidden transition-shadow duration-300 group-hover:shadow-[0_18px_36px_rgba(5,46,22,0.1)]"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                />
                {product.discountPercent > 0 && (
                  <span className="absolute top-4 left-4 px-2.5 py-1 rounded-full bg-white text-[#166534] text-[11px] font-bold">
                    {product.discountPercent}% OFF
                  </span>
                )}
              </Link>

              <div className="pt-4 px-1 flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[11px] uppercase tracking-[0.12em] text-[#647067] font-semibold">
                    {product.weight}
                  </p>
                  <Link
                    to={`/product/${product.slug}`}
                    className="mt-1 block text-base font-semibold text-[#142B1C] group-hover:text-[#166534] line-clamp-2 leading-snug"
                  >
                    {product.name}
                  </Link>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="text-base font-bold text-[#142B1C]">
                      {formatINR(product.price)}
                    </span>
                    {product.regularPrice > product.price && (
                      <span className="text-xs text-[#647067] line-through">
                        {formatINR(product.regularPrice)}
                      </span>
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    addToCart(product.slug, 1, {
                      x: rect.left + rect.width / 2,
                      y: rect.top + rect.height / 2,
                      image: product.image,
                    });
                  }}
                  aria-label={`Add ${product.name} to bag`}
                  className="mt-2 w-10 h-10 rounded-full bg-[#F0FDF4] text-[#166534] hover:bg-[#166534] hover:text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
