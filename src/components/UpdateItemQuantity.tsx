"use client";

import { useCartStore } from "@/store/cartSlice";
import { cartItem } from "@/types/product";

type UpdateItemQuantityProps = {
  cartItem: cartItem;
};

const UpdateItemQuantity = ({ cartItem }: UpdateItemQuantityProps) => {
  const addToCart = useCartStore((state) => state.addToCart);
  const removeCartItem = useCartStore((state) => state.removeCartItem);

  const btnStyle =
    "bg-red-600 hover:bg-red-700 w-7 h-7 text-white rounded-full text-lg ring-2 ring-red-600 ring-offset-2 flex items-center justify-center transition-colors disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700";

  return (
    <div
      role="group"
      aria-label={`Quantity for ${cartItem.name}`}
      className="flex items-center justify-center gap-3 md:gap-5"
    >
      <button
        type="button"
        onClick={() => removeCartItem(cartItem.id)}
        aria-label={`Decrease quantity of ${cartItem.name}`}
        className={btnStyle}
      >
        −
      </button>

      <span
        aria-live="polite"
        className="text-sm font-semibold min-w-5 text-center"
      >
        {cartItem.quantity}
      </span>

      <button
        type="button"
        onClick={() => addToCart(cartItem)}
        aria-label={`Increase quantity of ${cartItem.name}`}
        className={btnStyle}
      >
        +
      </button>
    </div>
  );
};

export default UpdateItemQuantity;
