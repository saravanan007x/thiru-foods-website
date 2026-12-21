import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { BRAND } from '../../data/brand';

gsap.registerPlugin(ScrollTrigger);

export function BrandStorySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      if (imgRef.current) {
        gsap.fromTo(
          imgRef.current,
          { yPercent: -8, scale: 1.1 },
          {
            yPercent: 8,
            scale: 1.04,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }

      gsap.fromTo(
        '.story-stagger',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 72%',
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 sm:py-28 bg-white">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Parallax Editorial Image */}
          <div className="lg:col-span-6 space-y-2.5">
            <div className="relative aspect-[16/11] rounded-[2rem] overflow-hidden bg-[#F0FDF4]">
              <img
                ref={imgRef}
                src={`${import.meta.env.BASE_URL}images/lifestyle/millet-farming-landscape.webp`}
                alt="Illustrative millet farming landscape at golden hour"
                loading="lazy"
                className="w-full h-full object-cover will-change-transform"
              />
            </div>
            <p className="text-[11px] text-[#647067] px-2">
              Illustrative artwork celebrating traditional millet cultivation.
            </p>
          </div>

          {/* Brand Story Copy */}
          <div className="lg:col-span-6 space-y-6">
            <p className="story-stagger text-xs uppercase tracking-[0.18em] text-[#166534] font-semibold">
              Our Story · Chennai
            </p>
            <h2 className="story-stagger font-serif text-3xl sm:text-5xl font-semibold text-[#052E16] leading-[1.1]">
              Bringing Traditional Millets Back to Everyday Kitchens
            </h2>
            <p className="story-stagger text-base text-[#142B1C]/90 leading-relaxed">
              {BRAND.story.intro}
            </p>
            <p className="story-stagger text-base text-[#647067] leading-relaxed">
              {BRAND.story.craft}
            </p>

            {/* Pillars */}
            <div className="story-stagger grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {BRAND.pillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="p-4 rounded-2xl bg-[#F0FDF4]/70 border border-[#DDE8DF]/70"
                >
                  <p className="text-sm font-bold text-[#052E16]">{pillar.title}</p>
                  <p className="text-xs text-[#647067] mt-1 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="story-stagger pt-2">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#166534] hover:bg-[#052E16] text-white text-sm font-semibold transition-colors"
              >
                <span>Read Our Full Story</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
