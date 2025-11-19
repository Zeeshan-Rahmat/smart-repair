import { Outlet } from "react-router"
import SideBar from "../components/navigation/SideBar"
import { useEffect, useState } from "react";
import HeaderMenu from "../components/navigation/HeaderMenu";
import { useMediaQuery } from "react-responsive";

const MainOutlet = () => {
    const [isSideBarOpen, setIsSideBarOpen] = useState(false);

    // const isMobileView = useMediaQuery({ maxWidth: 768 });
    const isDesktopView = useMediaQuery({ minWidth: 769 });

    useEffect(() => {
        if (!isSideBarOpen) {
            document.body.style.overflow = "visible"
        } else {
            document.body.style.overflow = "hidden"
        }

        return () => {
            document.body.style.overflow = "visible"
        }
    }, [isSideBarOpen]);

    return (
        <>
            <div className={`${isDesktopView && "flex"} w-full`}>
                <SideBar isDesktopView={isDesktopView} isSideBarOpen={isSideBarOpen} onOutsideClick={() => setIsSideBarOpen(false)} />
                <div className="w-full">
                    <HeaderMenu isDesktopView={isDesktopView} onBarClick={() => setIsSideBarOpen(true)} />
                    <Outlet />
                </div>
            </div>
        </>
    )
}

export default MainOutlet