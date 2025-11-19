import { FaBars } from "react-icons/fa6"
import { useLocation } from "react-router";
import { useAuth } from "../../context/AuthContext";
import { IoNotifications, IoTriangle } from "react-icons/io5";
import { RiMessage2Fill } from "react-icons/ri";
import ProfilePic from "../common/ProfilePic";
import LinkText from "../common/LinkText";
import { path } from "../../constants/path";
import { useState } from "react";

interface HeaderMenuProps {
    isDesktopView: boolean;
    onBarClick: () => void;
}

function capitalizeName(name: string) {
    const names = name.split("_");
    return names
        .map(n => n.charAt(0).toUpperCase() + n.slice(1))
        .join(" ");
}

const getPageTitle = (path: string) => {
    if (path === '/') return 'Dashboard';
    const name = path.substring(1);
    return capitalizeName(name);
};

const HeaderMenu = ({ isDesktopView, onBarClick }: HeaderMenuProps) => {
    const { shopInfo, user, logout } = useAuth();

    const [profileMenuOpen, setProfileMenuOpen] = useState(false);

    const location = useLocation();
    const { pathname } = location;

    const pageTitle = getPageTitle(pathname);

    return (
        <header className={`h-14 fixed top-0 z-10 bg-card border-b flex justify-between items-center px-4 ${isDesktopView ? "w-[calc(100%-15rem)]" : "w-full"}`}>
            <div className="flex items-center gap-4">
                {!isDesktopView && (<FaBars className="text-2xl cursor-pointer" onClick={onBarClick} />)}
                <p className="text-lg font-semibold flex gap-1.5">
                    <span>{pageTitle}</span>
                    <span>|</span>
                    <span>{shopInfo?.shopName}</span>
                </p>
            </div>
            <div className="flex items-center gap-4 text-xl">
                <RiMessage2Fill />
                <IoNotifications />
                <ProfilePic size='3' textSize="sm" onClick={() => setProfileMenuOpen(!profileMenuOpen)} />
            </div>
            <div className={`absolute top-full text-center right-4 mt-1 bg-card shadow-md rounded-sm p-4 text-sm ${profileMenuOpen ? "block" : "hidden"}`}>
                <IoTriangle className="absolute -top-3 right-1.5 text-card" size={20} />
                <p className="text-lg font-semibold mb-1">{user?.username || "Default User"}</p>
                <p className="text-xs text-gray-500 mb-1">{user?.email || "smartrepair@contact.com"}</p>
                <LinkText to={path.profile} text="Visit Profile" />
                <button className="mt-4 w-full p-1 bg-primary text-white rounded-sm" onClick={logout}>Logout</button>
            </div>
        </header>
    )
}

export default HeaderMenu