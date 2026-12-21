import { useNavigate } from "react-router-dom";
import { FaSignOutAlt } from "react-icons/fa";
import { useAuth } from "../../contexts/AuthContext";
import { path } from "../../constants/path";

interface LogoutButtonProps {
  fullWidth?: boolean;
  onAfterLogout?: () => void;
  className?: string;
}

const LogoutButton = ({
  fullWidth = true,
  onAfterLogout,
  className = "",
}: LogoutButtonProps) => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    onAfterLogout?.();
    navigate(path.login);
  };

  return (
    <button
      type="button"
      onClick={handleLogout}
      className={`${fullWidth ? "w-full" : ""} flex items-center justify-center gap-2 py-2 px-3 rounded-md bg-danger text-white text-sm font-medium hover:opacity-90 transition-opacity cursor-pointer ${className}`}
    >
      <FaSignOutAlt className="text-sm" />
      <span>Logout</span>
    </button>
  );
};

export default LogoutButton;
