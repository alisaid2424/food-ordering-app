"use client";

import MotionSection from "@/components/motion/MotionSection";
import { Link, usePathname } from "@/i18n/navigation";
import routes from "@/utils/routes";
import { useTranslations } from "next-intl";

const AdminTabs = () => {
  const t = useTranslations("admin.tabs");
  const pathname = usePathname();

  const tabs = [
    { title: t("profile"), href: routes.admin },
    { title: t("categories"), href: routes.categories },
    { title: t("menu-items"), href: routes.menuItems },
    { title: t("users"), href: routes.users },
    { title: t("orders"), href: routes.orders },
  ];

  const isActiveTab = (href: string) => {
    const hrefArray = href.split("/");
    return hrefArray.length > 2 ? pathname.startsWith(href) : pathname === href;
  };

  return (
    <nav aria-label="Admin navigation" className="my-10">
      <div className="flex items-center flex-wrap gap-7 justify-center">
        {tabs.map((tab, idx) => {
          const active = isActiveTab(tab.href);
          return (
            <MotionSection index={idx} key={tab.href}>
              <Link
                href={`${tab.href}?pageNumber=1`}
                aria-current={active ? "page" : undefined}
                className={`font-semibold rounded-md px-3 py-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700 ${
                  active
                    ? "text-white bg-red-600"
                    : "text-slate-900 hover:text-white hover:bg-slate-700"
                }`}
              >
                {tab.title}
              </Link>
            </MotionSection>
          );
        })}
      </div>
    </nav>
  );
};

export default AdminTabs;
