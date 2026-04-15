"use client";

import { deleteOrder } from "@/server/actions/order";
import { confirmDelete } from "@/utils/swal";
import { useLocale } from "next-intl";
import { FaRegTrashAlt } from "react-icons/fa";
import { toast } from "react-toastify";

interface DeleteOrderButtonProps {
  orderId: string;
  onSuccess?: () => void;
}
const DeleteOrderButton = ({ orderId, onSuccess }: DeleteOrderButtonProps) => {
  const locale = useLocale();

  const handleDelete = async () => {
    try {
      const confirmed = await confirmDelete(
        "Delete Order?",
        "Are you sure you want to delete this order?",
      );

      if (!confirmed) return;

      const res = await deleteOrder(orderId, locale);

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

export default DeleteOrderButton;
