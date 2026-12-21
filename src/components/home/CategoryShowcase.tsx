import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { CATEGORIES, getProductsByCategory } from '../../data/products';

gsap.registerPlugin(ScrollTrigger);

export function CategoryShowcase() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.cat-editorial-card',
        { clipPath: 'inset(10% 0% 10% 0% round 24px)', opacity: 0, y: 36 },
        {
          clipPath: 'inset(0% 0% 0% 0% round 24px)',
          opacity: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 78%',
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 sm:py-28 bg-[#F0FDF4]/55">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <p className="text-xs uppercase tracking-[0.18em] text-[#166534] font-semibold">
              Shop by Category
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#052E16] mt-2 leading-[1.1]">
              Crafted for Every Meal of the Day
            </h2>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#166534] hover:text-[#052E16] group"
          >
            <span>Browse All Categories</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {/* Editorial Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {CATEGORIES.map((cat, idx) => {
            const count = getProductsByCategory(cat.slug).length;
            const href = cat.slug === 'combo-packs' ? '/combos' : `/collections/${cat.slug}`;

            // Asymmetric editorial spans
            const spanClass =
              idx === 0
                ? 'md:col-span-7 min-h-[360px] lg:min-h-[430px]'
                : idx === 1
                ? 'md:col-span-5 min-h-[360px] lg:min-h-[430px]'
                : idx === 2
                ? 'md:col-span-4 min-h-[330px]'
                : idx === 3
                ? 'md:col-span-4 min-h-[330px]'
                : 'md:col-span-4 min-h-[330px]';

            const isContainStage = cat.slug === 'traditional-mixes' || cat.slug === 'combo-packs';

            return (
              <Link
                key={cat.slug}
                to={href}
                className={`cat-editorial-card group relative rounded-3xl overflow-hidden flex flex-col justify-end p-6 sm:p-8 ${spanClass} ${
                  isContainStage ? 'bg-white border border-[#DDE8DF]' : 'bg-[#052E16]'
                }`}
              >
                {/* Media Layer */}
                {isContainStage ? (
                  <div className="absolute inset-0 bg-gradient-to-b from-[#F0FDF4] via-[#F0FDF4]/60 to-white p-6 pb-28 flex items-center justify-center">
                    <img
                      src={cat.image}
                      alt={cat.name}
                      loading="lazy"
                      className="max-h-full w-auto object-contain transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                ) : (
                  <>
                    <img
                      src={cat.image}
                      alt={cat.name}
                      loading="lazy"
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#052E16]/88 via-[#052E16]/25 to-transparent" />
                  </>
                )}

                {/* Category Pill */}
                <div className="absolute top-5 left-5 z-10">
                  <span
                    className={`px-3 py-1 rounded-full text-[11px] font-semibold tracking-wide ${
                      isContainStage
                        ? 'bg-white text-[#166534] border border-[#DDE8DF]'
                        : 'bg-white/90 text-[#052E16] backdrop-blur-xs'
                    }`}
                  >
                    {count} {count === 1 ? 'Product' : 'Products'}
                  </span>
                </div>

                {/* Content Overlay */}
                <div className="relative z-10 flex items-end justify-between gap-4">
                  <div className="max-w-md">
                    <p
                      className={`text-[11px] uppercase tracking-[0.16em] font-semibold mb-1.5 ${
                        isContainStage ? 'text-[#166534]' : 'text-[#86EFAC]'
                      }`}
                    >
                      {cat.eyebrow}
                    </p>
                    <h3
                      className={`font-serif text-2xl sm:text-3xl font-semibold leading-tight ${
                        isContainStage ? 'text-[#052E16]' : 'text-white'
                      }`}
                    >
                      {cat.name}
                    </h3>
                    <p
                      className={`text-sm mt-2 line-clamp-2 ${
                        isContainStage ? 'text-[#647067]' : 'text-white/85'
                      }`}
                    >
                      {cat.description}
                    </p>
                  </div>

                  <span
                    className={`w-11 h-11 rounded-full shrink-0 flex items-center justify-center transition-all duration-300 ${
                      isContainStage
                        ? 'bg-[#166534] text-white group-hover:bg-[#052E16]'
                        : 'bg-white text-[#052E16] group-hover:bg-[#22C55E] group-hover:text-white'
                    }`}
                  >
                    <ArrowUpRight className="w-5 h-5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
