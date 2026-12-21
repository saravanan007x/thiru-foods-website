import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface CartItem {
  slug: string;
  quantity: number;
}

export interface FlyAnimationPayload {
  id: number;
  image: string;
  startX: number;
  startY: number;
}

interface ShopState {
  cart: CartItem[];
  wishlist: string[];
  cartOpen: boolean;
  searchOpen: boolean;
  quickViewSlug: string | null;
  flyItems: FlyAnimationPayload[];

  addToCart: (slug: string, quantity?: number, origin?: { x: number; y: number; image: string }) => void;
  removeFromCart: (slug: string) => void;
  updateQuantity: (slug: string, quantity: number) => void;
  clearCart: () => void;

  toggleWishlist: (slug: string) => void;
  isWishlisted: (slug: string) => boolean;

  setCartOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setQuickViewSlug: (slug: string | null) => void;
  removeFlyItem: (id: number) => void;
}

export const useShopStore = create<ShopState>()(
  persist(
    (set, get) => ({
      cart: [],
      wishlist: [],
      cartOpen: false,
      searchOpen: false,
      quickViewSlug: null,
      flyItems: [],

      addToCart: (slug, quantity = 1, origin) => {
        const current = get().cart;
        const existing = current.find((item) => item.slug === slug);
        const updated = existing
          ? current.map((item) =>
              item.slug === slug ? { ...item, quantity: item.quantity + quantity } : item
            )
          : [...current, { slug, quantity }];

        const nextFly = origin
          ? [
              ...get().flyItems,
              {
                id: Date.now() + Math.random(),
                image: origin.image,
                startX: origin.x,
                startY: origin.y,
              },
            ]
          : get().flyItems;

        set({ cart: updated, flyItems: nextFly });
      },

      removeFromCart: (slug) =>
        set((state) => ({
          cart: state.cart.filter((item) => item.slug !== slug),
        })),

      updateQuantity: (slug, quantity) => {
        if (quantity <= 0) {
          get().removeFromCart(slug);
          return;
        }
        set((state) => ({
          cart: state.cart.map((item) => (item.slug === slug ? { ...item, quantity } : item)),
        }));
      },

      clearCart: () => set({ cart: [] }),

      toggleWishlist: (slug) =>
        set((state) => {
          const exists = state.wishlist.includes(slug);
          return {
            wishlist: exists
              ? state.wishlist.filter((s) => s !== slug)
              : [...state.wishlist, slug],
          };
        }),

      isWishlisted: (slug) => get().wishlist.includes(slug),

      setCartOpen: (open) => set({ cartOpen: open }),
      setSearchOpen: (open) => set({ searchOpen: open }),
      setQuickViewSlug: (slug) => set({ quickViewSlug: slug }),
      removeFlyItem: (id) =>
        set((state) => ({
          flyItems: state.flyItems.filter((f) => f.id !== id),
        })),
    }),
    {
      name: 'thiru-foods-shop-v1',
      partialize: (state) => ({
        cart: state.cart,
        wishlist: state.wishlist,
      }),
    }
  )
);
