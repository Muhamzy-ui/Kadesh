import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,

      addItem: (product) => {
        const existing = get().items.find(
          (i) => i.id === product.id && i.selectedColor === product.selectedColor && i.selectedSize === product.selectedSize
        );
        if (existing) {
          set((state) => ({
            items: state.items.map((i) =>
              i.id === product.id && i.selectedColor === product.selectedColor && i.selectedSize === product.selectedSize
                ? { ...i, quantity: i.quantity + 1 }
                : i
            ),
          }));
        } else {
          set((state) => ({ items: [...state.items, { ...product, quantity: 1 }] }));
        }
      },

      removeItem: (id, color, size) => {
        set((state) => ({
          items: state.items.filter(
            (i) => !(i.id === id && i.selectedColor === color && i.selectedSize === size)
          ),
        }));
      },

      updateQuantity: (id, color, size, qty) => {
        if (qty < 1) return;
        set((state) => ({
          items: state.items.map((i) =>
            i.id === id && i.selectedColor === color && i.selectedSize === size
              ? { ...i, quantity: qty }
              : i
          ),
        }));
      },

      clearCart: () => set({ items: [] }),

      toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),

      get totalItems() {
        return get().items.reduce((sum, i) => sum + i.quantity, 0);
      },

      get totalPrice() {
        return get().items.reduce((sum, i) => sum + i.price * i.quantity, 0);
      },
    }),
    { name: 'kadesh-cart' }
  )
);
