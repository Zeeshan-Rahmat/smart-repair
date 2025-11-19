import { useState } from "react"
import { path } from "../../constants/path"
import { useAuth } from "../../context/AuthContext"
import ListItem from "./ListItem"
import CategoryList from "./CategoryList";

interface SideBarProps {
    isSideBarOpen: boolean;
    isDesktopView: boolean;
    onOutsideClick: () => void;
}

const SideBarOpen = ({ isSideBarOpen, isDesktopView, onOutsideClick }: SideBarProps) => {

    const [isOutsideClicked, setIsOutsideClicked] = useState(false);
    const { shopInfo } = useAuth();

    function handleOutsideClick() {
        setIsOutsideClicked(false);
        onOutsideClick();
    }

    return (
        <nav
            className={`${isDesktopView ? "w-auto h-screen sticky" : "w-full h-full fixed z-20"} top-0 left-0 transition-all
                ${!isDesktopView ? (isOutsideClicked || isSideBarOpen ? "bg-black/50" : "invisible") : ""}`}
            onClick={() => handleOutsideClick()}
        >
            <div
                className={`flex flex-col justify-between ${isDesktopView && "translate-x-0"} w-60 h-screen bg-card border-r transition-all duration-300
                ${!isDesktopView ? (isOutsideClicked || isSideBarOpen ? "translate-x-0" : "-translate-x-full") : ""}`}
                onClick={(e) => e.stopPropagation()} // prevent closing when clicking inside menu
            >
                <div className="px-3">
                    <p className="mb-3 h-14 flex justify-center items-center text-xl font-bold tracking-wider border-b-2">
                        <span>{shopInfo?.shopName || "Mobile Repair"}</span>
                    </p>

                    <div className="space-y-5">
                        <CategoryList title="Main">
                            <ListItem to={path.dashboard} icon="dashboard" text="Dashboard" />
                            <ListItem to={path.invoices} icon="invoices" text="Invoices" />
                            <ListItem to={path.customers} icon="customers" text="Customers" />
                            <ListItem to={path.stock} icon="stock" text="Stock" />
                            <ListItem to={path.expense} icon="expense" text="Expense" />
                        </CategoryList>
                        <CategoryList title="Settings">
                            <ListItem to={path.setting} icon="setting" text="Setting" />
                            <ListItem to={path.activity} icon="activity" text="Activity" />
                        </CategoryList>
                        <CategoryList title="Support">
                            <ListItem to={path.imeiCheck} icon="imei" text="IMEI Check" />
                            <ListItem to={path.gsmSearch} icon="search" text="GSM Search" />
                            <ListItem to={path.downloadArea} icon="download" text="Download Area" />
                            <ListItem to={path.hardwareArea} icon="hardware" text="Hardware Area" />
                        </CategoryList>
                    </div>
                </div>
                {/* <div>
                    <div className="p-3">
                        <button
                            className="w-full p-1 bg-primary text-white rounded-sm"
                            onClick={logout}>Logout</button>
                    </div>
                    <div className="w-full h-16 flex items-center justify-center bg-card border-t-2">
                        <p className="text-center text-gray-500">&copy; 2026 Smart Logic Lab</p>
                    </div>
                </div> */}
            </div>
        </nav>
    )
}

export default SideBarOpen;
