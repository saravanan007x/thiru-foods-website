import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { BRAND } from '../data/brand';
import { CATEGORIES } from '../data/products';
import { useShopStore } from '../store/useShopStore';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimeout = useRef<number | null>(null);
  const location = useLocation();

  const cartCount = useShopStore((s) => s.cart.reduce((sum, i) => sum + i.quantity, 0));
  const wishlistCount = useShopStore((s) => s.wishlist.length);
  const setCartOpen = useShopStore((s) => s.setCartOpen);
  const setSearchOpen = useShopStore((s) => s.setSearchOpen);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMegaOpen(false);
  }, [location.pathname, location.search]);

  const handleMegaEnter = () => {
    if (closeTimeout.current) window.clearTimeout(closeTimeout.current);
    setMegaOpen(true);
  };

  const handleMegaLeave = () => {
    closeTimeout.current = window.setTimeout(() => setMegaOpen(false), 140);
  };

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-[14px] font-medium tracking-[0.01em] transition-colors duration-200 ${
      isActive ? 'text-[#166534] font-semibold' : 'text-[#142B1C] hover:text-[#166534]'
    }`;

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-[#DDE8DF] shadow-[0_6px_28px_rgba(5,46,22,0.05)]'
          : 'bg-white border-b border-[#DDE8DF]/70'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 h-[76px] flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-3 shrink-0 group" aria-label="Thiru Foods Home">
          <img
            src={BRAND.logo}
            alt="Thiru Foods"
            className="h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8" aria-label="Primary Navigation">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/shop" className={navLinkClass}>
            Shop
          </NavLink>

          {/* Collections Mega Menu Trigger */}
          <div
            className="relative py-2"
            onMouseEnter={handleMegaEnter}
            onMouseLeave={handleMegaLeave}
          >
            <button
              type="button"
              onClick={() => setMegaOpen((o) => !o)}
              aria-expanded={megaOpen}
              className="flex items-center gap-1.5 text-[14px] font-medium text-[#142B1C] hover:text-[#166534] transition-colors cursor-pointer"
            >
              <span>Collections</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${megaOpen ? 'rotate-180 text-[#166534]' : ''}`}
              />
            </button>

            <AnimatePresence>
              {megaOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.2, ease: 'easeOut' }}
                  className="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-[780px] rounded-2xl bg-white border border-[#DDE8DF] shadow-[0_24px_60px_rgba(5,46,22,0.12)] p-6"
                >
                  <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#DDE8DF]/70">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.16em] text-[#166534] font-semibold">
                        Browse by Category
                      </p>
                      <p className="text-sm text-[#647067] mt-0.5">
                        100% natural, gluten-free millet foods crafted in Chennai
                      </p>
                    </div>
                    <Link
                      to="/shop"
                      className="text-xs font-semibold text-[#166534] hover:text-[#052E16] underline underline-offset-4"
                    >
                      View All 23 Products
                    </Link>
                  </div>
                  <div className="grid grid-cols-5 gap-3">
                    {CATEGORIES.map((cat) => (
                      <Link
                        key={cat.slug}
                        to={cat.slug === 'combo-packs' ? '/combos' : `/collections/${cat.slug}`}
                        className="group rounded-xl p-2.5 bg-[#F0FDF4]/60 hover:bg-[#F0FDF4] transition-colors border border-transparent hover:border-[#DDE8DF]"
                      >
                        <div className="aspect-[4/3] rounded-lg overflow-hidden bg-white mb-2.5 flex items-center justify-center">
                          <img
                            src={cat.image}
                            alt={cat.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                        <p className="text-[13px] font-semibold text-[#142B1C] group-hover:text-[#166534] leading-snug">
                          {cat.name}
                        </p>
                        <p className="text-[11px] text-[#647067] mt-0.5 line-clamp-1">{cat.eyebrow}</p>
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <NavLink to="/combos" className={navLinkClass}>
            Combo Packs
          </NavLink>
          <NavLink to="/about" className={navLinkClass}>
            Our Story
          </NavLink>
          <NavLink to="/contact" className={navLinkClass}>
            Contact
          </NavLink>
        </nav>

        {/* Utility Icons */}
        <div className="flex items-center gap-1.5 sm:gap-2.5">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Search products"
            className="p-2.5 rounded-full text-[#142B1C] hover:bg-[#F0FDF4] hover:text-[#166534] transition-colors cursor-pointer"
          >
            <Search className="w-[19px] h-[19px]" />
          </button>

          <Link
            to="/wishlist"
            aria-label="Wishlist"
            className="relative p-2.5 rounded-full text-[#142B1C] hover:bg-[#F0FDF4] hover:text-[#166534] transition-colors"
          >
            <Heart className="w-[19px] h-[19px]" />
            {wishlistCount > 0 && (
              <span className="absolute top-1 right-1 min-w-[17px] h-[17px] px-1 rounded-full bg-[#166534] text-white text-[10px] font-bold flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
          </Link>

          <button
            id="navbar-bag-icon"
            type="button"
            onClick={() => setCartOpen(true)}
            aria-label="Open shopping bag"
            className="relative flex items-center gap-2 px-3 py-2 rounded-full bg-[#F0FDF4] hover:bg-[#166534] text-[#142B1C] hover:text-white transition-colors duration-200 cursor-pointer"
          >
            <ShoppingBag className="w-[18px] h-[18px]" />
            <span className="hidden sm:inline text-[13px] font-semibold">Bag</span>
            <span className="min-w-[20px] h-[20px] px-1.5 rounded-full bg-[#166534] text-white text-[11px] font-bold flex items-center justify-center">
              {cartCount}
            </span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle menu"
            className="lg:hidden p-2.5 rounded-full text-[#142B1C] hover:bg-[#F0FDF4] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="lg:hidden overflow-hidden bg-white border-t border-[#DDE8DF]"
          >
            <div className="px-5 py-6 space-y-5">
              <div className="flex flex-col space-y-3">
                {[
                  { to: '/', label: 'Home' },
                  { to: '/shop', label: 'Shop All Products' },
                  { to: '/combos', label: 'Combo Packs' },
                  { to: '/about', label: 'Our Story' },
                  { to: '/contact', label: 'Contact Us' },
                  { to: '/track-order', label: 'Track Order' },
                ].map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className="text-base font-semibold text-[#142B1C] hover:text-[#166534] py-1"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>

              <div className="pt-4 border-t border-[#DDE8DF]">
                <p className="text-[11px] uppercase tracking-[0.15em] text-[#166534] font-semibold mb-3">
                  Collections
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  {CATEGORIES.map((cat) => (
                    <Link
                      key={cat.slug}
                      to={cat.slug === 'combo-packs' ? '/combos' : `/collections/${cat.slug}`}
                      className="px-3 py-2.5 rounded-xl bg-[#F0FDF4] text-[13px] font-medium text-[#142B1C] hover:text-[#166534]"
                    >
                      {cat.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
