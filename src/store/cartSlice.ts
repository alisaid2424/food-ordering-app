import { create } from "zustand";
import { persist, devtools } from "zustand/middleware";
import { cartItem } from "@/types/product";

type TProductsCart = {
  items: cartItem[];
  addToCart: (item: cartItem) => void;
  removeCartItem: (id: string) => void;
  removeItemFromCart: (id: string) => void;
  cleanUpCart: () => void;
};

export const useCartStore = create<TProductsCart>()(
  devtools(
    persist(
      (set, get) => ({
        items: [],

        addToCart: (item) => {
          const items = get().items;
          const existingItem = items.find((el) => el.id === item.id);

          if (existingItem) {
            set(
              {
                items: items.map((el) =>
                  el.id === item.id
                    ? {
                        ...el,
                        quantity: (el.quantity || 0) + 1,
                        size: item.size,
                        extras: item.extras,
                      }
                    : el,
                ),
              },
              false,
              "cart/addToCart",
            );
          } else {
            set(
              {
                items: [...items, { ...item, quantity: 1 }],
              },
              false,
              "cart/addToCart",
            );
          }
        },

        removeCartItem: (id) => {
          const items = get().items;
          const item = items.find((el) => el.id === id);

          if (!item) return;

          if (item.quantity === 1) {
            set(
              {
                items: items.filter((el) => el.id !== id),
              },
              false,
              "cart/removeCartItem",
            );
          } else {
            set(
              {
                items: items.map((el) =>
                  el.id === id ? { ...el, quantity: el.quantity! - 1 } : el,
                ),
              },
              false,
              "cart/decrementItem",
            );
          }
        },

        removeItemFromCart: (id) => {
          set(
            {
              items: get().items.filter((el) => el.id !== id),
            },
            false,
            "cart/removeItemFromCart",
          );
        },

        cleanUpCart: () => {
          set({ items: [] }, false, "cart/cleanUpCart");
        },
      }),
      {
        name: "cart-storage",
      },
    ),
    {
      name: "Cart Store",
    },
  ),
);
