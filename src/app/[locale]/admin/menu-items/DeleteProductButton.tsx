"use client";

import { deleteProduct } from "@/server/actions/product";
import { confirmDelete } from "@/utils/swal";
import { useLocale } from "next-intl";
import { FaRegTrashAlt } from "react-icons/fa";
import { toast } from "react-toastify";

interface DeleteProductButtonProps {
  productId: string;
  onSuccess?: () => void;
}
const DeleteProductButton = ({
  productId,
  onSuccess,
}: DeleteProductButtonProps) => {
  const locale = useLocale();

  const handleDelete = async () => {
    try {
      const confirmed = await confirmDelete(
        "Delete Product?",
        "Are you sure you want to delete this product?",
      );

      if (!confirmed) return;

      const res = await deleteProduct(productId, locale);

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

export default DeleteProductButton;
