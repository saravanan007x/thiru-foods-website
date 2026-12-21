import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowRight, Leaf, ShieldCheck, Sparkles } from 'lucide-react';

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const floatTweens: gsap.core.Tween[] = [];

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // 0.0 - 0.5s: Reveal hero background accent
      tl.fromTo(
        '.hero-bg-glow',
        { opacity: 0, scale: 0.92 },
        { opacity: 1, scale: 1, duration: 0.5 },
        0
      );

      // 0.2 - 0.9s: Reveal headline lines using staggered mask motion
      tl.fromTo(
        '.hero-headline-line',
        { yPercent: 110, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.7, stagger: 0.14 },
        0.2
      );

      // 0.4 - 1.2s: Animate product packages from distinct positions into composition
      tl.fromTo(
        '.hero-pack-center',
        { y: 70, scale: 0.86, opacity: 0 },
        { y: 0, scale: 1, opacity: 1, duration: 0.8 },
        0.4
      );
      tl.fromTo(
        '.hero-pack-left',
        { x: -70, y: 40, rotation: -14, scale: 0.85, opacity: 0 },
        { x: 0, y: 0, rotation: -7, scale: 1, opacity: 1, duration: 0.8 },
        0.5
      );
      tl.fromTo(
        '.hero-pack-right',
        { x: 70, y: 45, rotation: 14, scale: 0.85, opacity: 0 },
        { x: 0, y: 0, rotation: 7, scale: 1, opacity: 1, duration: 0.8 },
        0.56
      );
      tl.fromTo(
        '.hero-pack-back',
        { y: -45, scale: 0.82, opacity: 0 },
        { y: 0, scale: 1, opacity: 1, duration: 0.75 },
        0.64
      );

      // 0.8 - 1.5s: Reveal floating millet grains & botanical leaves
      tl.fromTo(
        '.hero-botanical',
        { scale: 0.88, opacity: 0, rotation: -4 },
        { scale: 1, opacity: 1, rotation: 0, duration: 0.7 },
        0.8
      );

      // 1.2 - 1.8s: Reveal CTA buttons and supporting content
      tl.fromTo(
        '.hero-copy-reveal',
        { y: 22, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.1 },
        1.2
      );

      // Continuous gentle floating after entrance completes
      tl.call(() => {
        floatTweens.push(
          gsap.to('.hero-float-center', {
            y: -12,
            duration: 3.4,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          }),
          gsap.to('.hero-float-left', {
            y: -16,
            rotation: -5,
            duration: 4.1,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          }),
          gsap.to('.hero-float-right', {
            y: -14,
            rotation: 9,
            duration: 3.8,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          }),
          gsap.to('.hero-float-back', {
            y: -10,
            duration: 4.6,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          }),
          gsap.to('.hero-botanical', {
            y: -8,
            rotation: 2,
            duration: 5.2,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          }),
          gsap.to('.hero-shadow-center', {
            scaleX: 0.9,
            opacity: 0.65,
            duration: 3.4,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          })
        );
      });
    }, section);

    // Pause floating animations when hero scrolls out of view for performance
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting ?? true;
        floatTweens.forEach((tw) => (visible ? tw.resume() : tw.pause()));
      },
      { threshold: 0.05 }
    );
    io.observe(section);

    // Desktop mouse-responsive parallax
    const handleMouseMove = (e: MouseEvent) => {
      if (window.innerWidth < 1024 || !stageRef.current) return;
      const rect = section.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;

      gsap.to('.hero-parallax-center', {
        x: nx * 24,
        y: ny * 18,
        rotationY: nx * 6,
        rotationX: -ny * 5,
        duration: 0.7,
        ease: 'power2.out',
      });
      gsap.to('.hero-parallax-left', {
        x: nx * -30,
        y: ny * 22,
        duration: 0.85,
        ease: 'power2.out',
      });
      gsap.to('.hero-parallax-right', {
        x: nx * -26,
        y: ny * -18,
        duration: 0.85,
        ease: 'power2.out',
      });
      gsap.to('.hero-parallax-back', {
        x: nx * 16,
        y: ny * -14,
        duration: 0.9,
        ease: 'power2.out',
      });
      gsap.to('.hero-parallax-leaves', {
        x: nx * -40,
        y: ny * -26,
        duration: 1.0,
        ease: 'power2.out',
      });
    };

    const handleMouseLeave = () => {
      gsap.to(
        '.hero-parallax-center, .hero-parallax-left, .hero-parallax-right, .hero-parallax-back, .hero-parallax-leaves',
        { x: 0, y: 0, rotationX: 0, rotationY: 0, duration: 0.9, ease: 'power3.out' }
      );
    };

    section.addEventListener('mousemove', handleMouseMove);
    section.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      io.disconnect();
      section.removeEventListener('mousemove', handleMouseMove);
      section.removeEventListener('mouseleave', handleMouseLeave);
      floatTweens.forEach((tw) => tw.kill());
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-[auto] lg:min-h-[86vh] flex items-center overflow-hidden bg-gradient-to-br from-white via-[#F0FDF4]/65 to-[#E6F8EC]/70"
    >
      {/* Ambient Mint Botanical Glow */}
      <div
        aria-hidden="true"
        className="hero-bg-glow pointer-events-none absolute -top-24 right-[-8%] w-[680px] h-[680px] rounded-full bg-[radial-gradient(circle,rgba(34,197,94,0.13)_0%,rgba(240,253,244,0.5)_48%,rgba(255,255,255,0)_74%)]"
      />
      <div
        aria-hidden="true"
        className="hero-bg-glow pointer-events-none absolute bottom-[-18%] left-[-6%] w-[460px] h-[460px] rounded-full bg-[radial-gradient(circle,rgba(22,101,52,0.08)_0%,rgba(255,255,255,0)_70%)]"
      />

      <div className="relative z-10 max-w-[1440px] mx-auto w-full px-4 sm:px-6 lg:px-10 py-12 sm:py-16 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-6">
          {/* LEFT 45% — Editorial Copy & CTAs */}
          <div className="lg:col-span-5 relative z-20 space-y-6 text-left">
            <div className="hero-copy-reveal inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#DDE8DF] text-[12px] font-semibold tracking-[0.08em] uppercase text-[#166534] shadow-xs">
              <Leaf className="w-3.5 h-3.5 text-[#22C55E]" />
              <span>Chennai’s Traditional Millet Kitchen</span>
            </div>

            <h1 className="font-serif text-[2.75rem] sm:text-[3.5rem] xl:text-[4.35rem] font-semibold text-[#052E16] leading-[1.06] tracking-[-0.02em]">
              <span className="block overflow-hidden pb-1">
                <span className="hero-headline-line block">Goodness in</span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span className="hero-headline-line block text-[#166534] italic font-medium">
                  Every Grain.
                </span>
              </span>
            </h1>

            <p className="hero-copy-reveal text-base sm:text-lg text-[#647067] leading-relaxed max-w-md">
              Traditional millet foods, thoughtfully crafted for modern kitchens. 100% natural,
              gluten-free, and ready to cook in minutes.
            </p>

            <div className="hero-copy-reveal flex flex-wrap items-center gap-3.5 pt-2">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#166534] hover:bg-[#052E16] text-white text-sm font-semibold shadow-[0_12px_28px_rgba(22,101,52,0.25)] transition-all duration-200 hover:-translate-y-0.5"
              >
                <span>Shop Now</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="#featured-showcase"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-[#F0FDF4] text-[#142B1C] border border-[#DDE8DF] text-sm font-semibold transition-all duration-200"
              >
                <span>Explore Our Products</span>
              </a>
            </div>

            <div className="hero-copy-reveal pt-5 border-t border-[#DDE8DF]/90 grid grid-cols-3 gap-4 max-w-md">
              <div className="flex items-center gap-2">
                <Leaf className="w-4 h-4 text-[#166534] shrink-0" />
                <span className="text-xs font-semibold text-[#142B1C]">100% Natural</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#166534] shrink-0" />
                <span className="text-xs font-semibold text-[#142B1C]">Gluten-Free</span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#166534] shrink-0" />
                <span className="text-xs font-semibold text-[#142B1C]">No Additives</span>
              </div>
            </div>
          </div>

          {/* RIGHT 55% — Independently Animated Floating Product Stage */}
          <div
            ref={stageRef}
            className="lg:col-span-7 relative h-[370px] sm:h-[460px] lg:h-[600px] xl:h-[640px] flex items-center justify-center perspective-1200"
          >
            {/* Floating Millet Grains & Botanical Leaves Layer */}
            <div className="hero-parallax-leaves pointer-events-none absolute inset-0 flex items-center justify-center z-0">
              <img
                src={`${import.meta.env.BASE_URL}images/ingredients/floating-millet-leaves.webp`}
                alt=""
                aria-hidden="true"
                className="hero-botanical w-[94%] max-w-[660px] h-auto object-contain opacity-90 select-none"
              />
            </div>

            {/* Optional 4th Background Pack — Sprouted Finger Millet Porridge Mix */}
            <div className="hero-parallax-back hidden sm:block absolute top-[4%] left-[52%] -translate-x-1/2 z-10 w-[135px] lg:w-[175px]">
              <div className="hero-pack-back">
                <Link
                  to="/product/sprouted-finger-millet-porridge-mix-300-gram"
                  aria-label="Sprouted Finger Millet Porridge Mix"
                  className="block group"
                >
                  <img
                    src={`${import.meta.env.BASE_URL}images/products/transparent/sprouted-finger-millet-porridge-mix.webp`}
                    alt="Sprouted Finger Millet Porridge Mix"
                    className="hero-float-back w-full h-auto object-contain opacity-95 drop-shadow-[0_18px_28px_rgba(5,46,22,0.16)] transition-transform duration-300 group-hover:scale-105"
                  />
                </Link>
              </div>
            </div>

            {/* Behind Left — Little Millet Ghee Cashew Pongal Mix */}
            <div className="hero-parallax-left absolute left-[2%] sm:left-[6%] lg:left-[5%] top-[18%] sm:top-[20%] z-20 w-[150px] sm:w-[205px] lg:w-[240px] xl:w-[265px]">
              <div className="hero-pack-left">
                <Link
                  to="/product/little-millet-ghee-cashew-pongal-mix"
                  aria-label="Little Millet Ghee Cashew Pongal Mix"
                  className="block group"
                >
                  <img
                    src={`${import.meta.env.BASE_URL}images/products/transparent/little-millet-ghee-cashew-pongal-mix.webp`}
                    alt="Little Millet Ghee Cashew Pongal Mix"
                    className="hero-float-left w-full h-auto object-contain drop-shadow-[0_24px_34px_rgba(5,46,22,0.2)] transition-transform duration-300 group-hover:scale-105"
                  />
                </Link>
                <div className="product-float-shadow w-[68%] h-5 mx-auto mt-1 rounded-full opacity-70" />
              </div>
            </div>

            {/* Behind Right — Finger Millet Rava Dosa Mix */}
            <div className="hero-parallax-right absolute right-[2%] sm:right-[6%] lg:right-[4%] top-[18%] sm:top-[20%] z-20 w-[150px] sm:w-[205px] lg:w-[240px] xl:w-[265px]">
              <div className="hero-pack-right">
                <Link
                  to="/product/finger-millet-rava-dosa-mix-300-gram"
                  aria-label="Finger Millet Rava Dosa Mix"
                  className="block group"
                >
                  <img
                    src={`${import.meta.env.BASE_URL}images/products/transparent/finger-millet-rava-dosa-mix.webp`}
                    alt="Finger Millet Rava Dosa Mix"
                    className="hero-float-right w-full h-auto object-contain drop-shadow-[0_24px_34px_rgba(5,46,22,0.2)] transition-transform duration-300 group-hover:scale-105"
                  />
                </Link>
                <div className="product-float-shadow w-[68%] h-5 mx-auto mt-1 rounded-full opacity-70" />
              </div>
            </div>

            {/* Center Foreground — Multi Millet Dal Crispy Dosa Mix */}
            <div className="hero-parallax-center relative z-30 w-[180px] sm:w-[235px] lg:w-[275px] xl:w-[305px] mt-16 sm:mt-20">
              <div className="hero-pack-center">
                <Link
                  to="/product/multi-millet-dal-crispy-dosa-mix-300-gram"
                  aria-label="Multi Millet Dal Crispy Dosa Mix"
                  className="block group"
                >
                  <img
                    src={`${import.meta.env.BASE_URL}images/products/transparent/multi-millet-dal-crispy-dosa-mix.webp`}
                    alt="Multi Millet Dal Crispy Dosa Mix"
                    className="hero-float-center w-full h-auto object-contain drop-shadow-[0_32px_44px_rgba(5,46,22,0.26)] transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </Link>
                <div className="hero-shadow-center product-float-shadow w-[76%] h-6 mx-auto mt-2 rounded-full" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
