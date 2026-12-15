import { getProducts } from "@/server/db/products";
import prisma from "@/utils/db";
import AdminTable from "@/components/AdminTable";
import { getTranslations } from "next-intl/server";
import { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("admin.tabs");

  return {
    title: t("menu-items"),
    robots: {
      index: false,
      follow: false,
    },
  };
}

interface MenuItemsPageProps {
  searchParams: Promise<{ pageNumber: string }>;
}
const MenuItemsPage = async ({ searchParams }: MenuItemsPageProps) => {
  const { pageNumber } = await searchParams;
  const page = Number(pageNumber) || 1;
  const [products, count, t] = await Promise.all([
    getProducts(page),
    prisma.product.count(),
    getTranslations("admin.menu-items.table"),
  ]);

  const columns = [
    { key: "name", name: t("name") },
    { key: "description", name: t("description") },
    { key: "image", name: t("image") },
    { key: "createdAt", name: t("createdAt") },
    { key: "updatedAt", name: t("updatedAt") },
  ];

  return (
    <AdminTable
      data={products}
      columns={columns}
      pageNumber={pageNumber}
      totalCount={count}
      type="menu-items"
    />
  );
};

export default MenuItemsPage;
