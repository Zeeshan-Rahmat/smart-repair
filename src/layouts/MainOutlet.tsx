import { Outlet } from "react-router"
import SideBar from "../components/navigation/SideBar"
import { useEffect, useState } from "react";
import HeaderMenu from "../components/navigation/HeaderMenu";

const MainOutlet = () => {
    const [isSideBarOpen, setIsSideBarOpen] = useState(false);

    useEffect(() => {
        if (!isSideBarOpen) {
            document.body.style.overflow = "auto"
        } else {
            document.body.style.overflow = "hidden"
        }

        return () => {
            document.body.style.overflow = "auto"
        }
    }, [isSideBarOpen])

    return (
        <>
            <SideBar isSideBarOpen={isSideBarOpen} onOutsideClick={() => setIsSideBarOpen(false)} />
            <HeaderMenu onBarClick={() => setIsSideBarOpen(true)} />
            <Outlet />
        </>
    )
}

export default MainOutlet