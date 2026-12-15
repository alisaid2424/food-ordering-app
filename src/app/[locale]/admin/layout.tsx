import { Metadata } from "next";
import AdminTabs from "./_components/AdminTabs";
import { getTranslations } from "next-intl/server";

export async function generateMetadata(): Promise<Metadata> {
  const trans = await getTranslations("navbar");

  return {
    title: {
      default: "Admin Dashboard | Profile Admin",
      template: `%s — ${trans("admin")}`,
    },
    description:
      "Administration dashboard to manage menu items, categories, orders, and user accounts.",
    robots: {
      index: false,
      follow: false,
    },
  };
}

const AdminLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <AdminTabs />
      <div aria-label="Admin workspace">{children}</div>
    </>
  );
};

export default AdminLayout;
