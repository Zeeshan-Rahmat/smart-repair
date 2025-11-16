import { Outlet } from "react-router-dom";

const LogSignLayout = () => {
    return (
        <main className="flex justify-center items-center w-full h-[100vh] bg-background p-5">
            <Outlet />
        </main>
    );
};

export default LogSignLayout;
