"use client";

import { deleteOrder } from "@/server/actions/order";
import { confirmDelete } from "@/utils/swal";
import { useLocale } from "next-intl";
import { useTransition } from "react";
import { FaRegTrashAlt } from "react-icons/fa";
import { toast } from "react-toastify";

interface DeleteOrderButtonProps {
  orderId: string;
  onSuccess?: () => void;
}

const DeleteOrderButton = ({ orderId, onSuccess }: DeleteOrderButtonProps) => {
  const locale = useLocale();
  const [isPending, startTransition] = useTransition();

  const handleDelete = async () => {
    if (isPending) return;

    try {
      const confirmed = await confirmDelete(
        "Delete Order?",
        "Are you sure you want to delete this order?",
      );

      if (!confirmed) return;

      startTransition(async () => {
        try {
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
      });
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Unknown error occurred",
      );
    }
  };

  return (
    <button
      type="button"
      onClick={handleDelete}
      disabled={isPending}
      aria-busy={isPending}
      aria-label="Delete order"
      title="Delete order"
      className="bg-red-600 text-white p-2 hover:bg-red-800 disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-300 rounded-lg inline-flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
    >
      <FaRegTrashAlt aria-hidden="true" size={20} />
    </button>
  );
};

export default DeleteOrderButton;
