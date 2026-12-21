import { FaTrash } from "react-icons/fa";

interface DeleteButtonProps {
  onClick: () => void;
  label?: string;
  variant?: "ghost" | "solid";
  disabled?: boolean;
  className?: string;
}

const DeleteButton = ({
  onClick,
  label = "Delete",
  variant = "ghost",
  disabled = false,
  className = "",
}: DeleteButtonProps) => {
  const styles =
    variant === "solid"
      ? "bg-danger text-white hover:opacity-90 px-3 py-1.5"
      : "text-danger hover:bg-danger-soft px-2.5 py-1.5";

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center gap-1.5 rounded-md text-sm font-medium transition-colors disabled:opacity-50 cursor-pointer ${styles} ${className}`}
    >
      <FaTrash className="text-xs" />
      <span>{label}</span>
    </button>
  );
};

export default DeleteButton;
