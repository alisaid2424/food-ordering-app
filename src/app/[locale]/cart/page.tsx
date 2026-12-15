import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import CartItems from "./_components/CartItems";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("cart");

  return {
    title: t("title"),
    description:
      "Review your selected meals, adjust quantities, and proceed to checkout.",
    robots: {
      index: false,
      follow: false,
    },
  };
}

const CartPage = async () => {
  const t = await getTranslations("cart");

  return (
    <section aria-labelledby="cart-heading" className="container section-gap">
      <h1
        id="cart-heading"
        className="text-red-600 text-center font-bold text-4xl italic"
      >
        {t("title")}
      </h1>

      <CartItems emptyMessage={t("noItemsInCart")} />
    </section>
  );
};

export default CartPage;
