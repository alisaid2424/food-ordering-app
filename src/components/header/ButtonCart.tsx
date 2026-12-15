"use client";

import { Link } from "@/i18n/navigation";
import { useCartStore } from "@/store/cartSlice";
import routes from "@/utils/routes";
import { useEffect, useState } from "react";
import { IoCartOutline } from "react-icons/io5";

const ButtonCart = () => {
  const [quantity, setQuantity] = useState(0);
  const [isAnimateCart, setIsAnimateCart] = useState(false);
  const items = useCartStore((state) => state.items);

  useEffect(() => {
    const total = items.reduce((acc, item) => acc + (item.quantity ?? 0), 0);
    setQuantity(total);
  }, [items]);

  useEffect(() => {
    if (!quantity) return;

    setIsAnimateCart(true);
    const debounceCart = setTimeout(() => {
      setIsAnimateCart(false);
    }, 300);

    return () => clearTimeout(debounceCart);
  }, [quantity]);

  const cartLabel =
    quantity === 0
      ? "Shopping cart, empty"
      : `Shopping cart, ${quantity} ${quantity === 1 ? "item" : "items"}`;

  return (
    <Link
      href={routes.cart}
      aria-label={cartLabel}
      className="flex relative rounded p-1 text-slate-900 hover:text-red-600 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
    >
      <IoCartOutline aria-hidden="true" className="text-3xl font-bold " />

      <span
        aria-live="polite"
        className={`absolute w-6 h-6 ltr:-end-3 rtl:-start-3 -top-2 rounded-full bg-red-600 flex items-center justify-center text-white text-xs font-semibold ${
          isAnimateCart ? "animate-pumping" : ""
        }`}
      >
        {quantity}
      </span>
    </Link>
  );
};

export default ButtonCart;
