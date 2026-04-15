"use client";

import { deleteCategory } from "@/server/actions/category";
import { confirmDelete } from "@/utils/swal";
import { useLocale } from "next-intl";
import { FaRegTrashAlt } from "react-icons/fa";
import { toast } from "react-toastify";

interface DeleteCategoryButtonProps {
  categoryId: string;
  onSuccess?: () => void;
}
const DeleteCategoryButton = ({
  categoryId,
  onSuccess,
}: DeleteCategoryButtonProps) => {
  const locale = useLocale();

  const handleDelete = async () => {
    try {
      const confirmed = await confirmDelete(
        "Delete Category?",
        "Are you sure you want to delete this category?",
      );

      if (!confirmed) return;

      const res = await deleteCategory(categoryId, locale);

      if (res.success) {
        toast.success(res.message);
        onSuccess?.();
      } else {
        toast.error(res.message);
      }
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Unknown error occurred",
      );
    }
  };

  return (
    <button
      onClick={handleDelete}
      className="bg-red-600 text-white p-2 hover:bg-red-800 transition-all duration-300 rounded-lg inline-block cursor-pointer"
    >
      <FaRegTrashAlt className="text-xl" />
    </button>
  );
};

export default DeleteCategoryButton;
