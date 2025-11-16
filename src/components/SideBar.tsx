import { useState } from "react"
import { path } from "../constants/path"
import { useAuth } from "../context/AuthContext"
import ListItem from "./ListItem"

interface SideBarProps {
    isSideBarOpen: boolean;
    onOutsideClick: () => void;
}

const SideBarOpen = ({ isSideBarOpen, onOutsideClick }: SideBarProps) => {
    const [isOutsideClicked, setIsOutsideClicked] = useState(false);
    const { shopInfo } = useAuth();

    function handleOutsideClick() {
        setIsOutsideClicked(false);
        onOutsideClick();
    }

    return (
        <nav
            className={`w-full h-full fixed top-0 left-0 transition-all
                ${isOutsideClicked || isSideBarOpen ? "bg-black/30" : "invisible"}`}
            onClick={() => handleOutsideClick()}
        >
            <div
                className={`w-60 h-screen p-3 bg-card border-r transition-all duration-300
                ${isOutsideClicked || isSideBarOpen ? "translate-x-0" : "-translate-x-full"}`}
                onClick={(e) => e.stopPropagation()} // prevent closing when clicking inside menu
            >
                <p className="mb-3 pb-2 text-center text-2xl font-bold tracking-wide border-b-2">
                    {shopInfo?.shopName || "Mobile Repair"}
                </p>

                <div className="space-y-5">
                    <div className="space-y-2">
                        <p className="px-2 text-gray-500 font-semibold">Main</p>
                        <ul className="flex flex-col gap-1">
                            <ListItem to={path.dashboard} icon="dashboard" text="Dashboard" />
                            <ListItem to={path.invoices} icon="invoices" text="Invoices" />
                            <ListItem to={path.customers} icon="customers" text="Customers" />
                            <ListItem to={path.stock} icon="stock" text="Stock" />
                            <ListItem to={path.expense} icon="expense" text="Expense" />
                        </ul>
                    </div>
                    <div className="space-y-2">
                        <p className="px-2 text-gray-500 font-semibold">Settings</p>
                        <ul className="flex flex-col gap-1">
                            <ListItem to={path.setting} icon="setting" text="Setting" />
                            <ListItem to={path.activity} icon="activity" text="Activity" />
                        </ul>
                    </div>
                    <div className="space-y-2">
                        <p className="px-2 text-gray-500 font-semibold">Support</p>
                        <ul className="flex flex-col gap-1">
                            <ListItem to={path.imeiCheck} icon="imei" text="IMEI Check" />
                            <ListItem to={path.gsmSearch} icon="search" text="GSM Search" />
                            <ListItem to={path.downloadArea} icon="download" text="Download Area" />
                            <ListItem to={path.hardwareArea} icon="hardware" text="Hardware Area" />
                        </ul>
                    </div>
                </div>
            </div>
        </nav>
    )
}

export default SideBarOpen;
