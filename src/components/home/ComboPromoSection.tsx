import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Check, Package, ShoppingBag } from 'lucide-react';
import { formatINR, getProductBySlug } from '../../data/products';
import { useShopStore } from '../../store/useShopStore';

gsap.registerPlugin(ScrollTrigger);

const FEATURED_COMBO_SLUGS = [
  'dosa-mixes-combo',
  'healthy-family-combo',
  'immunity-boosters-combo',
];

export function ComboPromoSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const visualRef = useRef<HTMLImageElement>(null);
  const [selectedSlug, setSelectedSlug] = useState(FEATURED_COMBO_SLUGS[0]);
  const addToCart = useShopStore((s) => s.addToCart);

  const combos = FEATURED_COMBO_SLUGS.map((slug) => getProductBySlug(slug)).filter(
    (p): p is NonNullable<typeof p> => Boolean(p)
  );
  const activeCombo = combos.find((c) => c.slug === selectedSlug) ?? combos[0];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.combo-reveal',
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 76%',
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!visualRef.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.fromTo(
      visualRef.current,
      { scale: 0.93, opacity: 0, y: 18 },
      { scale: 1, opacity: 1, y: 0, duration: 0.55, ease: 'power3.out' }
    );
  }, [selectedSlug]);

  if (!activeCombo) return null;

  return (
    <section ref={sectionRef} className="py-20 sm:py-28 bg-[#052E16] text-white relative overflow-hidden">
      {/* Subtle radial depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 w-[620px] h-[620px] rounded-full bg-[radial-gradient(circle,rgba(34,197,94,0.16)_0%,rgba(5,46,22,0)_70%)]"
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12">
          {/* Left Copy & Verified Combo Switcher */}
          <div className="lg:col-span-5 space-y-6">
            <div className="combo-reveal inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-semibold tracking-[0.14em] uppercase text-[#86EFAC]">
              <Package className="w-3.5 h-3.5" />
              <span>Curated Value Bundles</span>
            </div>

            <h2 className="combo-reveal font-serif text-3xl sm:text-5xl font-semibold leading-[1.08]">
              Thoughtfully Paired Millet Combos
            </h2>

            <p className="combo-reveal text-white/80 text-base leading-relaxed">
              Stock your pantry with verified multi-pack collections from Thiru Foods — crafted for
              crisp breakfasts, family meals, and daily nutrition.
            </p>

            {/* Combo Selector Pills */}
            <div className="combo-reveal flex flex-wrap gap-2.5 pt-1">
              {combos.map((combo) => (
                <button
                  key={combo.slug}
                  type="button"
                  onClick={() => setSelectedSlug(combo.slug)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    combo.slug === activeCombo.slug
                      ? 'bg-white text-[#052E16] shadow-md'
                      : 'bg-white/10 text-white/85 hover:bg-white/20'
                  }`}
                >
                  {combo.name}
                </button>
              ))}
            </div>

            {/* Verified Contents & Official Pricing */}
            <div className="combo-reveal rounded-3xl bg-white/[0.07] border border-white/15 p-6 space-y-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-serif text-2xl font-semibold text-white">{activeCombo.name}</h3>
                <div className="flex items-baseline gap-2.5">
                  <span className="text-2xl font-bold text-[#86EFAC]">
                    {formatINR(activeCombo.price)}
                  </span>
                  {activeCombo.regularPrice > activeCombo.price && (
                    <span className="text-sm text-white/55 line-through">
                      {formatINR(activeCombo.regularPrice)}
                    </span>
                  )}
                </div>
              </div>

              {activeCombo.comboItems.length > 0 && (
                <ul className="space-y-2 pt-1">
                  {activeCombo.comboItems.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-white/85">
                      <Check className="w-4 h-4 text-[#22C55E] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="pt-3 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    addToCart(activeCombo.slug, 1, {
                      x: rect.left + rect.width / 2,
                      y: rect.top + rect.height / 2,
                      image: activeCombo.image,
                    });
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-[#F0FDF4] text-[#052E16] text-sm font-semibold transition-colors cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add Combo to Bag</span>
                </button>
                <Link
                  to="/combos"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/25 hover:bg-white/10 text-white text-sm font-semibold transition-colors"
                >
                  <span>Shop All Combos</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* Right Multi-Product Composition Visual */}
          <div className="lg:col-span-7 flex flex-col items-center justify-center">
            <div className="relative w-full max-w-[620px] aspect-[5/4] rounded-[2rem] bg-gradient-to-b from-white/[0.12] to-white/[0.03] border border-white/10 p-6 sm:p-10 flex items-center justify-center">
              <img
                ref={visualRef}
                src={activeCombo.comboCompositionImage || activeCombo.image}
                alt={activeCombo.name}
                loading="lazy"
                className="w-full h-full object-contain drop-shadow-[0_28px_42px_rgba(0,0,0,0.45)]"
              />
            </div>
            {activeCombo.discountPercent > 0 && (
              <p className="mt-4 text-xs text-white/65">
                Official bundle savings of {activeCombo.discountPercent}% compared to regular catalog MRP.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
