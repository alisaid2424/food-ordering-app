import type { Metadata } from "next";
import OrderItems from "@/components/OrderItems";
import { Link } from "@/i18n/navigation";
import { getOrder } from "@/server/db/orders";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";

interface OrderDetailsPageProps {
  params: Promise<{ orderId: string }>;
}

export async function generateMetadata({
  params,
}: OrderDetailsPageProps): Promise<Metadata> {
  const { orderId } = await params;
  const order = await getOrder(orderId);

  if (!order) {
    return {
      title: "Order Not Found",
      description: "The requested order could not be found.",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const shortId = order.id.slice(-6);

  return {
    title: `Order #${shortId}`,
    description: `View details and items for order #${shortId}.`,
    robots: {
      index: false,
      follow: false,
    },
  };
}

const OrderDetailsPage = async ({ params }: OrderDetailsPageProps) => {
  const { orderId } = await params;
  const order = await getOrder(orderId);

  if (!order) notFound();

  const trans = await getTranslations();

  return (
    <section
      aria-label={`Order ${order.id}`}
      className="container mx-auto px-4"
    >
      <OrderItems order={order} />

      <Link
        href="/"
        className="block py-2 px-4 mt-7 mb-10 mx-auto w-fit text-white rounded-md bg-red-600 hover:bg-red-700 transition-colors font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
      >
        {trans("backToHome")}
      </Link>
    </section>
  );
};

export default OrderDetailsPage;
