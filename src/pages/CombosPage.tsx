import { Link } from 'react-router-dom';
import { Check, Package, ShoppingBag } from 'lucide-react';
import { formatINR, getProductsByCategory } from '../data/products';
import { useShopStore } from '../store/useShopStore';

export function CombosPage() {
  const combos = getProductsByCategory('combo-packs');
  const addToCart = useShopStore((s) => s.addToCart);

  return (
    <div className="bg-white min-h-screen pb-24">
      <section className="bg-[#052E16] text-white py-16 sm:py-20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-xs font-semibold uppercase tracking-[0.16em] text-[#86EFAC]">
            <Package className="w-3.5 h-3.5" />
            <span>Verified Official Bundles</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold mt-4">
            Thiru Foods Combo Packs
          </h1>
          <p className="text-white/80 text-base mt-3 max-w-2xl leading-relaxed">
            All 6 curated multi-pack bundles from our official catalog — thoughtfully paired for
            dosa lovers, families, kids, immunity, and daily millet nutrition.
          </p>
        </div>
      </section>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pt-14 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {combos.map((combo) => (
            <article
              key={combo.slug}
              className="rounded-3xl bg-white border border-[#DDE8DF] overflow-hidden flex flex-col sm:flex-row transition-shadow duration-300 hover:shadow-[0_18px_40px_rgba(5,46,22,0.08)]"
            >
              {/* Visual Stage */}
              <Link
                to={`/product/${combo.slug}`}
                className="sm:w-[44%] bg-[#F0FDF4] p-6 flex items-center justify-center relative shrink-0"
              >
                <img
                  src={combo.comboCompositionImage || combo.image}
                  alt={combo.name}
                  loading="lazy"
                  className="max-h-[240px] w-auto object-contain transition-transform duration-500 hover:scale-105"
                />
                {combo.discountPercent > 0 && (
                  <span className="absolute top-4 left-4 px-2.5 py-1 rounded-full bg-[#166534] text-white text-[11px] font-bold">
                    Save {combo.discountPercent}%
                  </span>
                )}
              </Link>

              {/* Content */}
              <div className="flex-1 p-6 sm:p-7 flex flex-col justify-between gap-5">
                <div className="space-y-3">
                  <Link
                    to={`/product/${combo.slug}`}
                    className="font-serif text-2xl font-semibold text-[#052E16] hover:text-[#166534] block leading-snug"
                  >
                    {combo.name}
                  </Link>

                  <div className="flex items-baseline gap-2.5">
                    <span className="text-2xl font-bold text-[#142B1C]">
                      {formatINR(combo.price)}
                    </span>
                    {combo.regularPrice > combo.price && (
                      <span className="text-sm text-[#647067] line-through">
                        {formatINR(combo.regularPrice)}
                      </span>
                    )}
                  </div>

                  {combo.comboItems.length > 0 && (
                    <ul className="space-y-1.5 pt-1">
                      {combo.comboItems.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-xs text-[#647067]">
                          <Check className="w-3.5 h-3.5 text-[#166534] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      addToCart(combo.slug, 1, {
                        x: rect.left + rect.width / 2,
                        y: rect.top + rect.height / 2,
                        image: combo.image,
                      });
                    }}
                    className="flex-1 py-3 px-5 rounded-full bg-[#166534] hover:bg-[#052E16] text-white text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add Combo</span>
                  </button>
                  <Link
                    to={`/product/${combo.slug}`}
                    className="py-3 px-4 rounded-full border border-[#DDE8DF] hover:bg-[#F0FDF4] text-[#142B1C] text-xs font-semibold transition-colors"
                  >
                    Details
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
