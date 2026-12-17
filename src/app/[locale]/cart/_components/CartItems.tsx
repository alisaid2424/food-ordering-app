"use client";

import { useEffect, useState } from "react";
import UpdateItemQuantity from "@/components/UpdateItemQuantity";
import { Link } from "@/i18n/navigation";
import { useCartStore } from "@/store/cartSlice";
import { formatCurrency } from "@/utils/formatters";
import { getDeliveryFee, getSubtotal } from "@/utils/helpers";
import LottieHandler from "@/utils/LottieHandler";
import Image from "next/image";
import Loading from "@/components/Loading";

interface CartItemsProps {
  emptyMessage: string;
}

const CartItems = ({ emptyMessage }: CartItemsProps) => {
  const [mounted, setMounted] = useState(false);
  const items = useCartStore((state) => state.items);
  const removeItemFromCart = useCartStore((state) => state.removeItemFromCart);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <Loading />;
  }

  const subtotal = getSubtotal(items);
  const deliveryFee = getDeliveryFee(items);
  const total = subtotal + deliveryFee;

  return items && items.length > 0 ? (
    <div className="lg:w-5/6 xl:w-4/6 mx-auto mt-10">
      <ul className="space-y-8">
        {items.map((item) => (
          <li key={item.id} className="mb-3">
            <div className="flex gap-6 justify-between flex-wrap items-center">
              <div className="flex items-center gap-4 sm:gap-10 basis-full sm:basis-2/4">
                <div className="relative w-24 h-24 shrink-0">
                  <Image
                    src={item.image}
                    className="object-contain"
                    alt={item.name}
                    fill
                  />
                </div>
                <div className="flex-1">
                  <h2 className="font-semibold md:text-lg text-neutral-900">
                    {item.name}
                  </h2>
                  <div className="relative mt-1">
                    {item.size && (
                      <span className="block text-sm text-accent">
                        Size: {item.size.name}
                      </span>
                    )}
                    {item.extras && item.extras.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-0.5">
                        <span className="text-sm">Extras:</span>
                        <ul className="flex flex-wrap gap-2">
                          {item.extras.map((extra) => (
                            <li key={extra.id}>
                              <span className="text-sm text-accent">
                                {extra.name} ({formatCurrency(extra.price)})
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    <span className="text-sm text-black font-medium mt-1 inline-block">
                      x {item.quantity}
                    </span>
                  </div>
                </div>
              </div>

              <UpdateItemQuantity cartItem={item} />

              <div className="flex items-center justify-end gap-5 sm:gap-10">
                <strong className="text-black text-lg">
                  {formatCurrency(item.basePrice)}
                </strong>

                <button
                  type="button"
                  onClick={() => removeItemFromCart(item?.id)}
                  aria-label={`Remove ${item.name}`}
                  className="text-gray-700 transition hover:text-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 rounded p-1"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    stroke="currentColor"
                    aria-hidden="true"
                    className="w-6 h-6"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <div
        aria-live="polite"
        className="flex flex-col justify-end gap-3 items-end mt-6"
      >
        <span className="text-accent font-medium">
          Subtotal:{" "}
          <strong className="text-black">{formatCurrency(subtotal)}</strong>
        </span>
        <span className="text-accent font-medium">
          Delivery:{" "}
          <strong className="text-black">{formatCurrency(deliveryFee)}</strong>
        </span>
        <span className="text-accent font-medium">
          Total: <strong className="text-black">{formatCurrency(total)}</strong>
        </span>
      </div>

      <div className="flex justify-end">
        <Link
          href={`/checkout?amount=${formatCurrency(total)}`}
          className="block mt-10 rounded-full bg-red-600 px-5 py-2 text-base text-white ring ring-offset-2 ring-red-600 transition-colors hover:bg-red-700 hover:ring-red-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
        >
          Checkout
        </Link>
      </div>
    </div>
  ) : (
    <div
      aria-live="polite"
      aria-label="popular cart status"
      className="w-full max-w-xs mx-auto py-14 text-center"
    >
      <LottieHandler type="empty" message={emptyMessage} />
      <Link
        href="/"
        className="px-4 py-2 mt-6 text-white rounded-md bg-red-600 hover:bg-red-700 transition-colors inline-block text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
      >
        Go to Home
      </Link>
    </div>
  );
};

export default CartItems;
