import Swal from "sweetalert2";

export const confirmDelete = async (title: string, text: string) => {
  const result = await Swal.fire({
    title,
    text,
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Yes, delete it!",
    cancelButtonText: "Cancel",
    buttonsStyling: false,
    customClass: {
      confirmButton: "bg-red-600 text-white px-4 py-2 rounded",
      cancelButton: "bg-blue-600 text-white px-4 py-2 rounded ms-2",
    },
  });

  return result.isConfirmed;
};
