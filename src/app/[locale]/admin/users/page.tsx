import { getUsers } from "@/server/db/users";
import prisma from "@/utils/db";
import AdminTable from "@/components/AdminTable";
import { getTranslations } from "next-intl/server";
import { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("admin.tabs");

  return {
    title: t("users"),
    robots: {
      index: false,
      follow: false,
    },
  };
}

interface UsersPageProps {
  searchParams: Promise<{ pageNumber: string }>;
}

const UsersPage = async ({ searchParams }: UsersPageProps) => {
  const { pageNumber } = await searchParams;
  const page = Number(pageNumber) || 1;
  const [users, count, t] = await Promise.all([
    getUsers(page),
    prisma.user.count(),
    getTranslations("admin.users.table"),
  ]);

  const columns = [
    { key: "name", name: t("name") },
    { key: "email", name: t("email") },
    { key: "image", name: t("image") },
    { key: "createdAt", name: t("createdAt") },
    { key: "updatedAt", name: t("updatedAt") },
  ];

  return (
    <AdminTable
      data={users}
      columns={columns}
      pageNumber={pageNumber}
      totalCount={count}
      type="users"
    />
  );
};

export default UsersPage;
