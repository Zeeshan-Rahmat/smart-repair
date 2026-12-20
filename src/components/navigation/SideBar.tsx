import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { path } from "../../constants/path";
import { useAuth } from "../../contexts/AuthContext";
import ListItem from "./ListItem";
import CategoryList from "./CategoryList";
import type { SideBarProps } from "../../types/appTypes";

const SideBarOpen = ({
  isSideBarOpen,
  isDesktopView,
  onOutsideClick,
}: SideBarProps) => {
  const [isOutsideClicked, setIsOutsideClicked] = useState(false);
  const { shopInfo, logout } = useAuth();
  const navigate = useNavigate();

  function handleOutsideClick() {
    setIsOutsideClicked(false);
    onOutsideClick();
  }

  function handleLogout() {
    logout();
    navigate(path.login);
  }

  return (
    <nav
      className={`${isDesktopView ? "w-auto h-screen sticky" : "w-full h-full fixed z-20"} top-0 left-0 transition-all
                ${!isDesktopView ? (isOutsideClicked || isSideBarOpen ? "bg-black/50" : "invisible") : ""}`}
      onClick={() => handleOutsideClick()}
    >
      <div
        className={`flex flex-col justify-between ${isDesktopView && "translate-x-0"} w-60 h-screen bg-card border-r border-border transition-all duration-300
                ${!isDesktopView ? (isOutsideClicked || isSideBarOpen ? "translate-x-0" : "-translate-x-full") : ""}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-3">
          <p className="mb-3 h-14 flex justify-center items-center text-xl font-bold tracking-wider border-b-2 border-border truncate">
            <span>{shopInfo?.shopName || "Smart Repair"}</span>
          </p>

          <div className="space-y-5">
            <CategoryList title="Main">
              <ListItem to={path.dashboard} icon="dashboard" text="Dashboard" />
              <ListItem
                to={path.repairJobs}
                icon="invoices"
                text="Repair Jobs"
              />
              <ListItem to={path.customers} icon="customers" text="Customers" />
            </CategoryList>
            <CategoryList title="Account">
              <ListItem to={path.profile} icon="setting" text="Shop Profile" />
            </CategoryList>
          </div>
        </div>

        <div className="p-3 border-t border-border">
          <button
            onClick={handleLogout}
            className="w-full py-2 px-3 bg-primary text-white rounded-md hover:opacity-90 cursor-pointer"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default SideBarOpen;
