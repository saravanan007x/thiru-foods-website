import { Link } from 'react-router-dom';
import { ArrowRight, Leaf } from 'lucide-react';
import { BRAND } from '../data/brand';

export function AboutPage() {
  return (
    <div className="bg-white min-h-screen pb-24">
      <section className="bg-[#F0FDF4]/70 border-b border-[#DDE8DF] py-16 sm:py-20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#DDE8DF] text-xs font-semibold uppercase tracking-[0.14em] text-[#166534]">
            <Leaf className="w-3.5 h-3.5 text-[#22C55E]" />
            <span>Our Story</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#052E16] mt-4 leading-[1.1]">
            Goodness in Every Grain, Crafted in Chennai
          </h1>
          <p className="text-base sm:text-lg text-[#647067] mt-4 leading-relaxed">
            {BRAND.story.intro}
          </p>
        </div>
      </section>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pt-14 space-y-20">
        {/* Story Visual + Narrative */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-2">
            <div className="aspect-[16/10] rounded-[2rem] overflow-hidden bg-[#F0FDF4]">
              <img
                src={`${import.meta.env.BASE_URL}images/lifestyle/millet-farming-landscape.webp`}
                alt="Illustrative millet farming landscape"
                className="w-full h-full object-cover"
              />
            </div>
            <p className="text-[11px] text-[#647067] px-2">
              Illustrative artwork celebrating traditional millet farming heritage.
            </p>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-serif text-3xl font-semibold text-[#052E16]">
              Wholesome Traditional Millets for Modern Kitchens
            </h2>
            <p className="text-base text-[#142B1C]/90 leading-relaxed">{BRAND.story.craft}</p>
            <p className="text-base text-[#647067] leading-relaxed">{BRAND.story.closing}</p>
            <p className="text-xs text-[#647067] pt-2">
              Official Legal Entity:{' '}
              <strong className="text-[#142B1C]">{BRAND.legalEntity}</strong> · Guindy, Chennai.
            </p>
            <div className="pt-2">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#166534] hover:bg-[#052E16] text-white text-sm font-semibold transition-colors"
              >
                <span>Explore Our Products</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {BRAND.pillars.map((p) => (
            <div
              key={p.title}
              className="p-6 rounded-3xl bg-[#F0FDF4]/60 border border-[#DDE8DF] space-y-2"
            >
              <h3 className="font-serif text-xl font-semibold text-[#052E16]">{p.title}</h3>
              <p className="text-sm text-[#647067] leading-relaxed">{p.description}</p>
            </div>
          ))}
        </div>

        {/* Official Policies */}
        <section id="policies" className="pt-10 border-t border-[#DDE8DF] space-y-8">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-[#166534] font-semibold">
              Store Policies
            </p>
            <h2 className="font-serif text-3xl font-semibold text-[#052E16] mt-1">
              Shipping, Returns &amp; Privacy
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-3xl bg-white border border-[#DDE8DF] space-y-2.5">
              <h3 className="font-serif text-xl font-semibold text-[#052E16]">
                Shipping &amp; Delivery
              </h3>
              <p className="text-sm text-[#647067] leading-relaxed">{BRAND.policies.shipping}</p>
            </div>

            <div className="p-6 rounded-3xl bg-white border border-[#DDE8DF] space-y-2.5">
              <h3 className="font-serif text-xl font-semibold text-[#052E16]">
                Cancellation &amp; Refund
              </h3>
              <p className="text-sm text-[#647067] leading-relaxed">{BRAND.policies.returns}</p>
            </div>

            <div className="p-6 rounded-3xl bg-white border border-[#DDE8DF] space-y-2.5">
              <h3 className="font-serif text-xl font-semibold text-[#052E16]">Privacy Policy</h3>
              <p className="text-sm text-[#647067] leading-relaxed">{BRAND.policies.privacy}</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
