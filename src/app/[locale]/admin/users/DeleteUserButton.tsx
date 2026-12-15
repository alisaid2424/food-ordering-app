"use client";

import { deleteUser } from "@/server/actions/auth";
import { confirmDelete } from "@/utils/swal";
import { useLocale } from "next-intl";
import { useTransition } from "react";
import { FaRegTrashAlt } from "react-icons/fa";
import { toast } from "react-toastify";

interface DeleteUserButtonProps {
  userId: string;
  onSuccess?: () => void;
}

const DeleteUserButton = ({ userId, onSuccess }: DeleteUserButtonProps) => {
  const locale = useLocale();
  const [isPending, startTransition] = useTransition();

  const handleDelete = async () => {
    if (isPending) return;

    try {
      const confirmed = await confirmDelete(
        "Delete User?",
        "Are you sure you want to delete this user?",
      );

      if (!confirmed) return;

      startTransition(async () => {
        try {
          const res = await deleteUser(userId, locale);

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
      aria-label="Delete user"
      title="Delete user"
      className="bg-red-600 text-white p-2 hover:bg-red-800 disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-300 rounded-lg inline-flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
    >
      <FaRegTrashAlt aria-hidden="true" size={20} />
    </button>
  );
};

export default DeleteUserButton;
