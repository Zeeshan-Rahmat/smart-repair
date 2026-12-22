import { Link, useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";

interface BackButtonProps {
  to?: string;
  label?: string;
  className?: string;
}

const BackButton = ({
  to,
  label = "Back",
  className = "",
}: BackButtonProps) => {
  const navigate = useNavigate();
  const styles = `inline-flex items-center gap-1.5 rounded-md border border-border bg-card px-2.5 py-1.5 text-sm font-medium text-text-primary hover:border-primary hover:text-primary transition-colors whitespace-nowrap cursor-pointer ${className}`;

  if (to) {
    return (
      <Link to={to} className={styles}>
        <FaArrowLeft className="text-xs" />
        <span>{label}</span>
      </Link>
    );
  }

  return (
    <button type="button" onClick={() => navigate(-1)} className={styles}>
      <FaArrowLeft className="text-xs" />
      <span>{label}</span>
    </button>
  );
};

export default BackButton;
