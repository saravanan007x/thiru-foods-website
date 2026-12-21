import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, RotateCw, ShoppingBag } from 'lucide-react';
import { formatINR, getProductBySlug } from '../../data/products';
import { useShopStore } from '../../store/useShopStore';

gsap.registerPlugin(ScrollTrigger);

interface ShowcaseItem {
  slug: string;
  eyebrow: string;
  headline: string;
  tagline: string;
  transparentImage: string;
  backImage?: string;
}

const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    slug: 'multi-millet-dal-crispy-dosa-mix-300-gram',
    eyebrow: '01 / Signature Crisp',
    headline: 'Multi Millet Dal Crispy Dosa Mix',
    tagline:
      'A wholesome blend of traditional millets and protein-rich dals crafted for golden, crisp dosas in minutes.',
    transparentImage: `${import.meta.env.BASE_URL}images/products/transparent/multi-millet-dal-crispy-dosa-mix.webp`,
  },
  {
    slug: 'finger-millet-rava-dosa-mix-300-gram',
    eyebrow: '02 / Calcium-Rich Classic',
    headline: 'Finger Millet Rava Dosa Mix',
    tagline:
      'Lacy, crisp rava dosas powered by ragi (finger millet) for a light, nourishing South Indian breakfast.',
    transparentImage: `${import.meta.env.BASE_URL}images/products/transparent/finger-millet-rava-dosa-mix.webp`,
  },
  {
    slug: 'little-millet-ghee-cashew-pongal-mix',
    eyebrow: '03 / Comforting Tradition',
    headline: 'Little Millet Ghee Cashew Pongal Mix',
    tagline:
      'Aromatic, hearty pongal made with little millet (samai), roasted cashews, and traditional spices.',
    transparentImage: `${import.meta.env.BASE_URL}images/products/transparent/little-millet-ghee-cashew-pongal-mix.webp`,
  },
  {
    slug: 'sprouted-finger-millet-porridge-mix-300-gram',
    eyebrow: '04 / Gentle Daily Nourishment',
    headline: 'Sprouted Finger Millet Porridge Mix',
    tagline:
      'Finely milled sprouted ragi porridge mix designed for smooth, comforting bowls across every generation.',
    transparentImage: `${import.meta.env.BASE_URL}images/products/transparent/sprouted-finger-millet-porridge-mix.webp`,
    backImage: `${import.meta.env.BASE_URL}images/products/transparent/sprouted-finger-millet-porridge-mix-back.webp`,
  },
];

export function PedestalShowcase() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const productImgRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const addToCart = useShopStore((s) => s.addToCart);

  // Reset flip when active product changes
  useEffect(() => {
    setFlipped(false);
  }, [activeIndex]);

  // Animate product entrance whenever activeIndex changes
  useEffect(() => {
    if (!productImgRef.current) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    gsap.fromTo(
      productImgRef.current,
      { y: 26, opacity: 0, scale: 0.93 },
      { y: 0, opacity: 1, scale: 1, duration: 0.55, ease: 'power3.out' }
    );
  }, [activeIndex]);

  // Desktop pinned scroll storytelling
  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      const st = ScrollTrigger.create({
        trigger: el,
        start: 'top top',
        end: () => `+=${window.innerHeight * 2.6}`,
        pin: true,
        scrub: 0.4,
        onUpdate: (self) => {
          const idx = Math.min(
            SHOWCASE_ITEMS.length - 1,
            Math.floor(self.progress * SHOWCASE_ITEMS.length)
          );
          setActiveIndex((prev) => (prev === idx ? prev : idx));
        },
      });
      return () => st.kill();
    });

    return () => mm.revert();
  }, []);

  const current = SHOWCASE_ITEMS[activeIndex];
  const productData = getProductBySlug(current.slug);

  const handleStageMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -ny * 10, ry: nx * 12 });
  };

  const handleAdd = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!productData) return;
    const rect = e.currentTarget.getBoundingClientRect();
    addToCart(productData.slug, 1, {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
      image: productData.image,
    });
  };

  return (
    <section id="featured-showcase" className="bg-white border-t border-[#DDE8DF]/70">
      <div
        ref={wrapperRef}
        className="min-h-[auto] lg:min-h-screen flex items-center py-16 lg:py-0"
      >
        <div className="max-w-[1440px] mx-auto w-full px-4 sm:px-6 lg:px-10">
          {/* Section Top Bar */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 lg:mb-10">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-[#166534] font-semibold">
                Signature Spotlight
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#052E16] mt-1">
                Four Kitchen Essentials
              </h2>
            </div>

            {/* Interactive Step Selector (works on both desktop click & mobile tap) */}
            <div className="flex flex-wrap gap-2">
              {SHOWCASE_ITEMS.map((item, idx) => (
                <button
                  key={item.slug}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    idx === activeIndex
                      ? 'bg-[#166534] text-white shadow-xs'
                      : 'bg-[#F0FDF4] text-[#142B1C] hover:bg-[#DDE8DF]'
                  }`}
                >
                  0{idx + 1}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">
            {/* Pedestal Visual Stage */}
            <div className="lg:col-span-6">
              <div
                onMouseMove={handleStageMove}
                onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
                className="relative aspect-[4/4.4] sm:aspect-[4/4.1] max-h-[560px] w-full mx-auto rounded-[2rem] overflow-hidden bg-[#F0FDF4] border border-[#DDE8DF]/80 flex items-center justify-center perspective-1200"
              >
                {/* Supplied Green Circular Pedestal Backdrop */}
                <img
                  src={`${import.meta.env.BASE_URL}images/backgrounds/green-pedestal.webp`}
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 w-full h-full object-cover object-bottom select-none"
                />

                {/* Subtle botanical accent */}
                <img
                  src={`${import.meta.env.BASE_URL}images/ingredients/floating-millet-leaves.webp`}
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-6 -right-8 w-56 h-56 object-contain opacity-30"
                />

                {/* Independent Transparent Product Package over Pedestal */}
                <div
                  ref={productImgRef}
                  className="relative z-10 w-[58%] sm:w-[52%] -mt-12 sm:-mt-16 transition-transform duration-300 ease-out preserve-3d"
                  style={{
                    transform: `rotateX(${tilt.rx}deg) rotateY(${flipped ? 180 : tilt.ry}deg)`,
                  }}
                >
                  <img
                    src={current.transparentImage}
                    alt={current.headline}
                    className="w-full h-auto object-contain backface-hidden drop-shadow-[0_24px_32px_rgba(5,46,22,0.34)]"
                  />
                  {current.backImage && (
                    <img
                      src={current.backImage}
                      alt={`${current.headline} back packaging`}
                      className="absolute inset-0 w-full h-full object-contain backface-hidden rotate-y-180 drop-shadow-[0_24px_32px_rgba(5,46,22,0.34)]"
                    />
                  )}
                </div>

                {/* Packaging Flip Button when both accurate front & back images exist */}
                {current.backImage && (
                  <button
                    type="button"
                    onClick={() => setFlipped((f) => !f)}
                    className="absolute bottom-5 right-5 z-20 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/95 hover:bg-[#166534] text-[#142B1C] hover:text-white text-xs font-semibold shadow-md transition-colors cursor-pointer"
                  >
                    <RotateCw className="w-3.5 h-3.5" />
                    <span>{flipped ? 'View Front Pack' : 'Flip Pack (Back)'}</span>
                  </button>
                )}

                {/* Progress pill */}
                <div className="absolute bottom-5 left-5 z-20 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-xs text-[11px] font-semibold text-[#142B1C]">
                  {activeIndex + 1} / {SHOWCASE_ITEMS.length}
                </div>
              </div>
            </div>

            {/* Product Storytelling & Purchase Controls */}
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-3">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#166534]">
                  {current.eyebrow}
                </p>
                <h3 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#052E16] leading-[1.12]">
                  {current.headline}
                </h3>
                <p className="text-base text-[#647067] leading-relaxed max-w-lg">
                  {current.tagline}
                </p>
              </div>

              {productData && (
                <div className="flex flex-wrap items-baseline gap-4 pt-1">
                  <span className="text-3xl font-bold text-[#142B1C]">
                    {formatINR(productData.price)}
                  </span>
                  {productData.regularPrice > productData.price && (
                    <>
                      <span className="text-base text-[#647067] line-through">
                        {formatINR(productData.regularPrice)}
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-[#F0FDF4] text-[#166534] text-xs font-bold">
                        Save {productData.discountPercent}%
                      </span>
                    </>
                  )}
                  <span className="text-sm font-medium text-[#647067]">
                    · Net Wt. {productData.weight}
                  </span>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  to={`/product/${current.slug}`}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#166534] hover:bg-[#052E16] text-white text-sm font-semibold transition-colors"
                >
                  <span>Shop Product</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <button
                  type="button"
                  onClick={handleAdd}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#F0FDF4] hover:bg-[#166534] text-[#166534] hover:text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Bag</span>
                </button>
              </div>

              {/* Scroll guide rail */}
              <div className="pt-6 border-t border-[#DDE8DF] grid grid-cols-2 sm:grid-cols-4 gap-3">
                {SHOWCASE_ITEMS.map((item, idx) => (
                  <button
                    key={item.slug}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`text-left p-2.5 rounded-xl transition-colors cursor-pointer ${
                      idx === activeIndex
                        ? 'bg-[#F0FDF4] text-[#052E16]'
                        : 'text-[#647067] hover:bg-[#F0FDF4]/50'
                    }`}
                  >
                    <div
                      className={`h-0.5 mb-2 rounded-full transition-colors ${
                        idx === activeIndex ? 'bg-[#166534]' : 'bg-[#DDE8DF]'
                      }`}
                    />
                    <p className="text-[11px] font-semibold line-clamp-2 leading-snug">
                      {item.headline.replace(' Mix', '')}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
