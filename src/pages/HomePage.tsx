import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { HeroSection } from '../components/home/HeroSection';
import { PedestalShowcase } from '../components/home/PedestalShowcase';
import { CategoryShowcase } from '../components/home/CategoryShowcase';
import { HorizontalFeaturedSection } from '../components/home/HorizontalFeaturedSection';
import { ComboPromoSection } from '../components/home/ComboPromoSection';
import { BrandStorySection } from '../components/home/BrandStorySection';

export function HomePage() {
  return (
    <div>
      <HeroSection />
      <PedestalShowcase />
      <CategoryShowcase />
      <HorizontalFeaturedSection />
      <ComboPromoSection />
      <BrandStorySection />

      {/* Minimal Pantry CTA Strip */}
      <section className="py-16 sm:py-20 bg-[#F0FDF4] border-t border-[#DDE8DF]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <p className="text-xs uppercase tracking-[0.18em] text-[#166534] font-semibold">
              Start Cooking Better
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#052E16] mt-1">
              Explore All 23 Natural Millet Mixes &amp; Combos
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#166534] hover:bg-[#052E16] text-white text-sm font-semibold transition-colors"
            >
              <span>Shop All Products</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/combos"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-[#DDE8DF]/40 text-[#142B1C] border border-[#DDE8DF] text-sm font-semibold transition-colors"
            >
              <span>View Combo Packs</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
