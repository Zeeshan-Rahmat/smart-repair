import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FaBars } from "react-icons/fa6";
import { useAuth } from "../../contexts/AuthContext";
import ProfilePic from "../common/ProfilePic";
import { path } from "../../constants/path";
import LogoutButton from "../common/LogoutButton";

interface HeaderMenuProps {
  isDesktopView: boolean;
  onBarClick: () => void;
}

const getPageTitle = (pathname: string): string => {
  if (pathname === "/" || pathname === path.dashboard) return "Dashboard";
  if (pathname === path.customers) return "Customers";
  if (pathname === path.repairJobs) return "Repair Jobs";
  if (pathname.startsWith("/repair-jobs/")) return "Repair Job Details";
  if (pathname === path.profile) return "Shop Profile";
  if (pathname === path.editProfile) return "Edit Profile";

  const clean = pathname.replace(/^\//, "").replace(/[-_]/g, " ");
  return clean
    .split(" ")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

const HeaderMenu = ({ isDesktopView, onBarClick }: HeaderMenuProps) => {
  const { shopInfo, user, logout } = useAuth();
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const location = useLocation();
  const navigate = useNavigate();
  const pageTitle = getPageTitle(location.pathname);

  useEffect(() => {
    setProfileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!profileMenuOpen) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setProfileMenuOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setProfileMenuOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [profileMenuOpen]);

  const handleLogout = () => {
    setProfileMenuOpen(false);
    logout();
    navigate(path.login);
  };

  return (
    <header
      className={`h-14 fixed top-0 z-10 bg-card border-b border-border flex justify-between items-center px-4 print:hidden ${
        isDesktopView ? "w-[calc(100%-15rem)]" : "w-full"
      }`}
    >
      <div className="flex items-center gap-3 min-w-0">
        {!isDesktopView && (
          <button
            type="button"
            onClick={onBarClick}
            className="p-1.5 rounded-md hover:opacity-80 cursor-pointer"
            aria-label="Open navigation menu"
          >
            <FaBars className="text-xl" />
          </button>
        )}
        <div className="flex items-center gap-2 min-w-0">
          <h1 className="text-lg font-semibold truncate">{pageTitle}</h1>
          {shopInfo?.shopName && (
            <>
              <span className="opacity-30 hidden sm:inline">|</span>
              <span className="text-sm opacity-70 truncate hidden sm:inline">
                {shopInfo.shopName}
              </span>
            </>
          )}
        </div>
      </div>

      <div className="relative" ref={menuRef}>
        <button
          type="button"
          onClick={() => setProfileMenuOpen((prev) => !prev)}
          className="flex items-center gap-2.5 rounded-full p-1 pr-2.5 border border-transparent hover:border-border transition-colors cursor-pointer"
          aria-expanded={profileMenuOpen}
          aria-label="Open account menu"
        >
          <ProfilePic size="3" textSize="xs" onClick={() => {}} />
          <div className="hidden md:block text-left leading-tight">
            <p className="text-sm font-medium max-w-[140px] truncate">
              {user?.username || "Owner"}
            </p>
            <p className="text-[11px] opacity-60 max-w-[140px] truncate">
              {shopInfo?.shopName || "Smart Repair"}
            </p>
          </div>
        </button>

        {profileMenuOpen && (
          <div className="absolute right-0 top-full mt-2 w-72 rounded-xl bg-card border border-border shadow-lg overflow-hidden z-30">
            <div className="flex flex-col items-center gap-3 p-4 border-b border-border">
              <ProfilePic size="9" textSize="2xl" onClick={() => {}} />
              <div className="min-w-0 flex-1 text-center">
                <p className="font-semibold text-sm truncate">
                  {user?.username || "Owner"}
                </p>
                <p className="text-xs opacity-65 truncate">
                  {user?.email || ""}
                </p>
              </div>
            </div>

            {shopInfo && (
              <div className="mx-3 mt-3 p-2.5 rounded-lg bg-background border border-border text-xs space-y-0.5">
                <p className="font-semibold truncate">{shopInfo.shopName}</p>
                {shopInfo.phone && (
                  <p className="opacity-70 truncate">{shopInfo.phone}</p>
                )}
                {shopInfo.shopAddress && (
                  <p className="opacity-70 truncate">{shopInfo.shopAddress}</p>
                )}
              </div>
            )}

            <div className="p-2 space-y-1">
              <Link
                to={path.profile}
                className="flex items-center gap-2.5 px-3 py-2 rounded-md text-sm hover:bg-background transition-colors"
              >
                <span>View Profile</span>
              </Link>
              <Link
                to={path.editProfile}
                className="flex items-center gap-2.5 px-3 py-2 rounded-md text-sm hover:bg-background transition-colors"
              >
                <span>Edit Shop Profile</span>
              </Link>
            </div>

            <div className="p-2 border-t border-border">
              <LogoutButton fullWidth />
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default HeaderMenu;
