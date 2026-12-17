"use client";

import { FC, useTransition } from "react";
import { motion } from "motion/react";
import {
  CATEGORIES_PER_PAGE,
  ORDERS_PER_PAGE,
  PRODUCTS_PER_PAGE,
  USERS_PER_PAGE,
} from "@/utils/constants";
import Image from "next/image";
import { FiEdit } from "react-icons/fi";
import { TbListDetails } from "react-icons/tb";
import { UserRole } from "@prisma/client";
import Pagination from "./Pagination";
import LottieHandler from "@/utils/LottieHandler";
import DeleteUserButton from "@/app/[locale]/admin/users/DeleteUserButton";
import DeleteCategoryButton from "@/app/[locale]/admin/categories/DeleteCategoryButton";
import DeleteProductButton from "@/app/[locale]/admin/menu-items/DeleteProductButton";
import DeleteOrderButton from "@/app/[locale]/admin/orders/_components/DeleteOrderButton";
import { Link, useRouter } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import AnimatedText from "./motion/Animatedtext";

interface AdminTableProps {
  data: any[]; // eslint-disable-line @typescript-eslint/no-explicit-any
  columns: Array<{ key: string; name: string }>;
  pageNumber: string;
  totalCount: number;
  type: "users" | "categories" | "menu-items" | "orders";
}

const AdminTable: FC<AdminTableProps> = ({
  data,
  columns,
  pageNumber,
  totalCount,
  type,
}) => {
  const t = useTranslations("admin");
  const router = useRouter();
  const [, startTransition] = useTransition();
  const currentPage = parseInt(pageNumber) || 1;

  const itemsPerPage =
    type === "users"
      ? USERS_PER_PAGE
      : type === "categories"
        ? CATEGORIES_PER_PAGE
        : type === "menu-items"
          ? PRODUCTS_PER_PAGE
          : ORDERS_PER_PAGE;

  const pages = Math.ceil(totalCount / itemsPerPage);

  const getCreateText = () => {
    switch (type) {
      case "users":
        return t("adminTable.createUser");
      case "categories":
        return t("adminTable.createCategory");
      case "menu-items":
        return t("adminTable.createProduct");
      default:
        return "";
    }
  };

  const handleDeleteSuccess = () => {
    const isLastItemOnPage = data.length === 1;
    if (isLastItemOnPage && currentPage > 1) {
      router.push(`/admin/${type}?pageNumber=${currentPage - 1}`);
    } else {
      startTransition(() => {
        router.refresh();
      });
    }
  };

  return (
    <section
      aria-label={`table-${type}`}
      className="section-gap lg:w-5/6 xl:w-3/4 mx-auto"
    >
      <div className="wrapper">
        {type !== "orders" && (
          <div className="mb-10">
            <Link
              href={`/admin/${type}/add`}
              className="inline-block rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700"
            >
              <AnimatedText
                text={getCreateText()}
                className="bg-green-600 hover:bg-green-700 transition-colors w-fit py-2 px-3 rounded-md font-semibold text-lg text-white"
              />
            </Link>
          </div>
        )}

        {data.length > 0 ? (
          <>
            <div className="overflow-x-auto mt-5">
              <table className="table text-center w-full min-w-[800px] rounded-xl overflow-hidden">
                <thead className="text-lg bg-red-600 text-white">
                  <tr>
                    <th scope="col" className="p-3">
                      {t("adminTable.tableHeaders.index")}
                    </th>

                    {columns.map((column) => (
                      <th
                        key={column.key}
                        scope="col"
                        className={`p-3 ${
                          column.key === "createdAt" ||
                          column.key === "updatedAt"
                            ? "hidden lg:table-cell p-3 text-center align-middle"
                            : ""
                        }`}
                      >
                        {column.name}
                      </th>
                    ))}
                    <th scope="col" className="p-3 text-center">
                      {t("adminTable.tableHeaders.actions")}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {data.map((item, index) => (
                    <motion.tr
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: index * 0.05 }}
                      key={item.id}
                      className="odd:bg-red-50 even:bg-red-100 hover:bg-red-200 transition-colors"
                    >
                      <td className="p-3">
                        {(currentPage - 1) * itemsPerPage + index + 1}
                      </td>
                      {columns.map((column) => {
                        const value = item[column.key];

                        if (column.key === "image") {
                          return (
                            <td
                              key={column.key}
                              className="hidden md:table-cell p-3 text-center align-middle"
                            >
                              {value ? (
                                <Image
                                  src={value}
                                  alt={item.label || item.id}
                                  width={50}
                                  height={50}
                                  className="object-cover rounded-full mx-auto"
                                />
                              ) : null}
                            </td>
                          );
                        }

                        if (
                          column.key === "createdAt" ||
                          column.key === "updatedAt"
                        ) {
                          return (
                            <td
                              key={column.key}
                              className="hidden lg:table-cell p-3 text-center align-middle"
                            >
                              {new Date(value).toDateString()}
                            </td>
                          );
                        }

                        return (
                          <td key={column.key} className="p-3">
                            {value}
                          </td>
                        );
                      })}

                      <td className="p-3">
                        <div className="flex items-center justify-center gap-2 md:gap-3">
                          {type !== "orders" ? (
                            <Link
                              href={`/admin/${type}/${item.id}/edit`}
                              aria-label={`Edit ${type.slice(0, -1)}`}
                              title={`Edit ${type.slice(0, -1)}`}
                              className="bg-green-600 text-white rounded-lg p-2 hover:bg-green-700 transition-colors inline-block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700"
                            >
                              <FiEdit aria-hidden="true" className="text-xl" />
                            </Link>
                          ) : (
                            <Link
                              href={`/admin/${type}/${item.id}`}
                              title="View order details"
                              aria-label="View order details"
                              className="bg-blue-600 text-white rounded-lg p-2 hover:bg-blue-700 transition-colors inline-block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                            >
                              <TbListDetails
                                aria-hidden="true"
                                className="text-xl"
                              />
                            </Link>
                          )}

                          {type === "users" ? (
                            item.role !== UserRole.ADMIN && (
                              <DeleteUserButton
                                userId={item.id}
                                onSuccess={handleDeleteSuccess}
                              />
                            )
                          ) : type === "categories" ? (
                            <DeleteCategoryButton
                              categoryId={item.id}
                              onSuccess={handleDeleteSuccess}
                            />
                          ) : type === "menu-items" ? (
                            <DeleteProductButton
                              productId={item.id}
                              onSuccess={handleDeleteSuccess}
                            />
                          ) : (
                            <DeleteOrderButton
                              orderId={item.id}
                              onSuccess={handleDeleteSuccess}
                            />
                          )}
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>

            <Pagination
              pageNumber={currentPage}
              pages={pages}
              route={`/admin/${type}`}
            />
          </>
        ) : (
          <div
            aria-live="polite"
            aria-label={`popular ${type} status`}
            className="w-full max-w-xs mx-auto"
          >
            <LottieHandler
              type="empty"
              message={`${t("adminTable.noDataFound")} ${t(`tabs.${type}`)}`}
            />
          </div>
        )}
      </div>
    </section>
  );
};

export default AdminTable;
