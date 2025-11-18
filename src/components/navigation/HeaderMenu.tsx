import { FaBars } from "react-icons/fa6"
import { useLocation } from "react-router";
import { useAuth } from "../../context/AuthContext";
import { IoNotifications, IoPerson } from "react-icons/io5";
import { RiMessage2Fill } from "react-icons/ri";

interface HeaderMenuProps {
    isDesktopView: boolean;
    onBarClick: () => void;
}

const getPageTitle = (path: string) => {
    if (path === '/') return 'Dashboard';
    const name = path.substring(1);
    return name.charAt(0).toUpperCase() + name.slice(1);
};

const HeaderMenu = ({ isDesktopView, onBarClick }: HeaderMenuProps) => {
    const { shopInfo } = useAuth();
    const location = useLocation();
    const { pathname } = location;

    const pageTitle = getPageTitle(pathname);

    return (
        <header className="w-full h-14 bg-card border-b flex justify-between items-center px-4">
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
                <IoPerson />
            </div>
        </header>
    )
}

export default HeaderMenu