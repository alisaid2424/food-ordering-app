import { getCategoriesByPagenation } from "@/server/db/categories";
import prisma from "@/utils/db";
import AdminTable from "@/components/AdminTable";
import { getTranslations } from "next-intl/server";
import { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("admin.tabs");

  return {
    title: t("categories"),
    robots: {
      index: false,
      follow: false,
    },
  };
}

type CategoriesPageProps = {
  searchParams: Promise<{
    pageNumber: string;
  }>;
};

const CategoriesPage = async ({ searchParams }: CategoriesPageProps) => {
  const { pageNumber } = await searchParams;
  const page = Number(pageNumber) || 1;
  const [categories, count, t] = await Promise.all([
    getCategoriesByPagenation(page),
    prisma.category.count(),
    getTranslations("admin.categories.table"),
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
      data={categories}
      columns={columns}
      pageNumber={pageNumber}
      totalCount={count}
      type="categories"
    />
  );
};

export default CategoriesPage;
