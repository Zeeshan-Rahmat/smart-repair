import { FaEdit } from "react-icons/fa";

interface EditButtonProps {
  onClick: () => void;
  label?: string;
  variant?: "ghost" | "solid";
  disabled?: boolean;
  className?: string;
}

const EditButton = ({
  onClick,
  label = "Edit",
  variant = "ghost",
  disabled = false,
  className = "",
}: EditButtonProps) => {
  const styles =
    variant === "solid"
      ? "bg-info text-white hover:opacity-90 px-3 py-1.5"
      : "text-info hover:bg-info/15 px-2.5 py-1.5";

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center gap-1.5 rounded-md text-sm font-medium transition-colors disabled:opacity-50 cursor-pointer ${styles} ${className}`}
    >
      <FaEdit className="text-xs" />
      <span>{label}</span>
    </button>
  );
};

export default EditButton;
