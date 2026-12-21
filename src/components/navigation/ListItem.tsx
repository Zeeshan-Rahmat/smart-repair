import type { JSX } from "react";
import { FaFileInvoice, FaMoneyCheckAlt, FaSearch } from "react-icons/fa";
import { FaBarcode, FaBoxesStacked, FaDownload } from "react-icons/fa6";
import { IoMdSettings } from "react-icons/io";
import { IoHardwareChip, IoPerson } from "react-icons/io5";
import { MdLocalActivity, MdSpaceDashboard } from "react-icons/md";
import { NavLink } from "react-router";

interface ListItemProps {
  to: string;
  icon: string;
  text: string;
}

function iconRenderer(iconName: string): JSX.Element {
  switch (iconName) {
    case "dashboard":
      return <MdSpaceDashboard />;
    case "invoices":
      return <FaFileInvoice />;
    case "customers":
      return <IoPerson />;
    case "stock":
      return <FaBoxesStacked />;
    case "expense":
      return <FaMoneyCheckAlt />;
    case "setting":
      return <IoMdSettings />;
    case "activity":
      return <MdLocalActivity />;
    case "imei":
      return <FaBarcode />;
    case "search":
      return <FaSearch />;
    case "download":
      return <FaDownload />;
    case "hardware":
      return <IoHardwareChip />;
    default:
      return <MdSpaceDashboard />;
  }
}

const ListItem = ({ to, icon, text }: ListItemProps) => {
  return (
    <li>
      <NavLink
        to={to}
        className={({ isActive }) =>
          `flex items-center gap-3 text-sm px-3 py-2 rounded-md transition-colors ${
            isActive
              ? "bg-primary text-white shadow-sm font-medium"
              : "hover:bg-primary-light hover:text-white"
          }`
        }
      >
        {iconRenderer(icon)}
        <span>{text}</span>
      </NavLink>
    </li>
  );
};

export default ListItem;
