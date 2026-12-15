import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import { Link } from "@/i18n/navigation";

interface PaymentConfirmProps {
  searchParams: Promise<{ orderId?: string }>;
}

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("messages.paymentConfirm");

  return {
    title: t("title"),
    description: t("message"),
    robots: {
      index: false,
      follow: false,
    },
  };
}

const PaymentConfirm = async ({ searchParams }: PaymentConfirmProps) => {
  const { orderId } = await searchParams;
  const t = await getTranslations("messages.paymentConfirm");

  return (
    <section
      aria-labelledby="payment-confirm-heading"
      className="flex flex-col items-center justify-center min-h-[calc(100vh-114px)] px-4"
    >
      <Image
        src="/verified.gif"
        alt={t("title")}
        width={130}
        height={130}
        unoptimized
      />

      <h1
        id="payment-confirm-heading"
        className="text-[24px] font-semibold text-neutral-900 mt-4 text-center"
      >
        {t("title")}
      </h1>

      <p className="text-[17px] text-center mt-4 max-w-md text-gray-700">
        {t("message")}
      </p>

      {orderId && (
        <Link
          href={`/order-details/${orderId}`}
          className="px-4 py-2 mt-6 text-white rounded-md bg-red-600 hover:bg-red-700 transition-colors font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
        >
          {t("viewOrder")}
        </Link>
      )}
    </section>
  );
};

export default PaymentConfirm;
