import { Link } from "react-router-dom";
import { FaExternalLinkAlt } from "react-icons/fa";

interface OpenButtonProps {
  to: string;
  label?: string;
  variant?: "ghost" | "solid";
  className?: string;
}

const OpenButton = ({
  to,
  label = "Open",
  variant = "ghost",
  className = "",
}: OpenButtonProps) => {
  const styles =
    variant === "solid"
      ? "bg-primary text-white hover:opacity-90 px-3 py-1.5"
      : "text-primary hover:bg-primary/15 px-2.5 py-1.5";

  return (
    <Link
      to={to}
      className={`inline-flex items-center gap-1.5 rounded-md text-sm font-medium transition-colors whitespace-nowrap ${styles} ${className}`}
    >
      <span>{label}</span>
      <FaExternalLinkAlt className="text-[11px]" />
    </Link>
  );
};

export default OpenButton;
