import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext"
import { path } from "../../constants/path";

const Congrats = () => {

    const { user, shopInfo } = useAuth();

    return (
        <>
            <div className="w-full h-[100vh] bg-gray-100 p-5">
                <header className="p-5 text-center">
                    <h1 className="text-xl font-semibold">
                        {shopInfo?.shopName ?? "Smart Repair Desk"}
                    </h1>
                </header>
                <hr className="mb-10" />
                <main className="space-y-5 max-w-5xl m-auto">
                    <h2 className="text-2xl">Hey {user?.username ?? "User"}, Congratulations</h2>
                    <p>
                        Thank you for registering. Your account has been created successfully. A confirmation email has been sent to your registered email address. If you don't receive it, please check your Spam/Junk mail folder.

                    </p>
                    <p>
                        To change your password, please click on the link in the email we sent to your registered email address.

                    </p>
                    <p>
                        <Link to={path.login} className="underline text-blue-800">Click here to Login</Link>
                    </p>
                    <p>
                        <Link to={path.setPassword} className="underline text-blue-800">Click here to Set Password</Link>
                    </p>
                </main>
            </div>
        </>
    )
}

export default Congrats