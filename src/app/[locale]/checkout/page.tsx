"use client";

import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import { useSearchParams } from "next/navigation";
import CheckoutForm from "./_components/CheckoutForm";
import type { StripeElementsOptions } from "@stripe/stripe-js";
import Loading from "@/components/Loading";
import { Suspense } from "react";

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHER_KEY!);

const Checkout = () => {
  const searchParams = useSearchParams();
  const rawAmount = searchParams.get("amount")?.replace("$", "");
  const amount = rawAmount ? Math.round(Number(rawAmount)) : 0;

  const options: StripeElementsOptions = {
    mode: "payment",
    currency: "usd",
    amount: amount * 100,
    appearance: {
      theme: "stripe",
    },
  };

  return (
    <section aria-label="Payment details">
      <h1 className="sr-only">Checkout</h1>

      <Suspense fallback={<Loading />}>
        <Elements stripe={stripePromise} options={options}>
          <CheckoutForm amount={amount} />
        </Elements>
      </Suspense>
    </section>
  );
};

export default Checkout;
