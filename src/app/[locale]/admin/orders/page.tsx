import AdminTable from "@/components/AdminTable";
import { getOrders } from "@/server/db/orders";
import prisma from "@/utils/db";
import { Metadata } from "next";
import { getTranslations } from "next-intl/server";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("admin.tabs");

  return {
    title: t("orders"),
    robots: {
      index: false,
      follow: false,
    },
  };
}

interface OrdersPageProps {
  searchParams: Promise<{ pageNumber: string }>;
}

const OrdersPage = async ({ searchParams }: OrdersPageProps) => {
  const { pageNumber } = await searchParams;
  const page = Number(pageNumber) || 1;
  const [orders, count, t] = await Promise.all([
    getOrders(page),
    prisma.order.count(),
    getTranslations("admin.orders.table"),
  ]);

  const columns = [
    { key: "userName", name: t("userName") },
    { key: "email", name: t("email") },
    { key: "amount", name: t("amount") },
    { key: "createdAt", name: t("createdAt") },
    { key: "updatedAt", name: t("updatedAt") },
  ];

  return (
    <AdminTable
      data={orders}
      columns={columns}
      pageNumber={String(pageNumber)}
      totalCount={count}
      type="orders"
    />
  );
};

export default OrdersPage;
