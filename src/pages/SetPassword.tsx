import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button";
import InputBox from "../components/InputBox";
import { useAuth } from "../context/AuthContext";
import { path } from "../constants/path";

interface FetchReturn {
    statusCode: number;
    message: string;
}

async function signUp(username: string, email: string, password: string): Promise<FetchReturn | Error> {
    const BASE_URL = import.meta.env.VITE_API_BASE_URL;

    if (!BASE_URL) {
        throw new Error("VITE_API_BASE_URL is not defined in environment variables.");
    }

    try {
        const res = await fetch(`${BASE_URL}/auth/signup`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username, email, password })
        });

        const statusCode = res.status;
        const jsonData = await res.json();

        return { statusCode, message: jsonData.message };
    } catch (error) {
        return error as Error;
    }
}

async function shopAdded(email: string, shopName: string, shopAddress: string): Promise<FetchReturn | Error> {
    try {
        const res = await fetch("http://localhost:5000/api/auth/shop-info", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, shopName, shopAddress })
        });

        const statusCode = res.status;
        const jsonData = await res.json();

        return { statusCode, message: jsonData.message };
    } catch (error) {
        return error as Error;
    }
}

const SetPassword = () => {
    document.title = 'Set Password | Smart Repair';

    const { shopInfo, user } = useAuth()

    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();


    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (password !== confirmPassword) {
            setError('Password and Confirm Password Does Not Match');
            return;
        }

        if (!shopInfo?.email || !user?.username || !shopInfo.shopName || !shopInfo.shopAddress) {
            alert("Please Add Your Email, Username, Shop Name and Address Before Registring. You Will be Redirected to SignUp Page");
            navigate(path.signup);
            return;
        }

        const { email, shopName, shopAddress } = shopInfo;
        const { username } = user;

        try {

            const signUpResult = await signUp(username, email, password);

            if (signUpResult instanceof Error) {
                alert(`Sign-up error: ${signUpResult.message}`);
                return;
            }

            if (signUpResult.statusCode !== 200 && signUpResult.statusCode !== 201) {
                alert(`Sign-up failed: ${signUpResult.message}`);
                return;
            }

            alert(signUpResult.message);

            const shopAddedResult = await shopAdded(email, shopName, shopAddress);

            if (shopAddedResult instanceof Error) {
                alert(`Shop added error: ${shopAddedResult.message}`);
                return;
            }

            if (shopAddedResult.statusCode === 200 || shopAddedResult.statusCode === 201) {
                alert(shopAddedResult.message);

                localStorage.clear();
                sessionStorage.setItem("shopInfo", JSON.stringify(shopInfo));
                navigate(path.dashboard);

            } else {
                alert(`Shop addition failed: ${shopAddedResult.message}`);
            }

        } catch (error) {
            alert(`An unexpected error occurred: ${error}`);
        }
    };

    return (
        <>
            <section className="bg-white rounded-sm w-full max-w-md p-5 space-y-5">
                <h1 className="text-center text-3xl font-semibold mb-10">Set Your New Password</h1>
                <form onSubmit={handleSubmit} className="space-y-5">

                    <div className="space-y-1">
                        <label htmlFor="password">Password:</label>
                        <InputBox
                            id='password'
                            placeholder=""
                            type='password'
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>

                    <div className="space-y-1">
                        <label htmlFor="confirmPassword">Confirm Password:</label>
                        <InputBox
                            id='confirmPassword'
                            placeholder=""
                            type='password'
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                        />
                    </div>

                    <Button type="submit" text="Set Password" />
                </form>
                {error && <p className="text-red-600 text-center">{error}</p>}
            </section>
        </>
    );
};

export default SetPassword;