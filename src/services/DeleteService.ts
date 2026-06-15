import Swal from "sweetalert2/dist/sweetalert2.js";

export const deleteHandler = (title: string) => {
  return Swal.fire({
    title: title,
    text: "This action cannot be undone.",
    icon: "warning",
    showCancelButton: true,
    customClass: {
      confirmButton: "btn btn-danger",
      cancelButton: "btn btn-secondary",
    },
    confirmButtonText: "Delete",
  });
};

export default deleteHandler;
