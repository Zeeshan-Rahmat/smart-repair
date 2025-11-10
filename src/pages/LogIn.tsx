import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Button from "../components/Button";
import InputBox from "../components/InputBox";
import { path } from "../constants/path";

interface FetchReturn {
    statusCode: number;
    message: string;
    user: { email: string, username: string };
    shopInfo: { email: string, shopName: string, shopAddress: string };
    token: string;
}

async function logInUser(email: string, password: string): Promise<FetchReturn | Error> {
    const BASE_URL = import.meta.env.VITE_API_BASE_URL;

    if (!BASE_URL) {
        throw new Error("VITE_API_BASE_URL is not defined in environment variables.");
    }

    try {
        const res = await fetch(`${BASE_URL}/auth/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password })
        });

        const statusCode = res.status;
        const jsonData = await res.json();

        return { statusCode, message: jsonData.message, user: jsonData.user, shopInfo: jsonData.shopInfo, token: jsonData.token };
    } catch (error) {
        return error as Error;
    }
}

const Login = () => {
    document.title = 'Login | Smart Repair';

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [rememberMe, setRememberMe] = useState(false)
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {

            console.log("Before Login");

            const logInResult = await logInUser(email, password);


            console.log("LogedIn Message", logInResult.message);

            console.log("After Login");

            if (logInResult instanceof Error) {
                alert(`Log-in error: ${logInResult.message}`);
                return;
            }

            console.log("statues code: ", logInResult.statusCode);
            console.log("user: ", logInResult.user);
            console.log("shop Info: ", logInResult.shopInfo);


            console.log("After instanceof Error");

            if (logInResult.statusCode === 200 || logInResult.statusCode === 201) {
                alert(logInResult.message);

                login(logInResult.user, logInResult.shopInfo, logInResult.token)
                navigate(path.dashboard);

            } else {
                alert(`Shop addition failed: ${logInResult.message}`);
            }


            console.log("After statues code");

        } catch (error) {
            alert(`An unexpected error occurred: ${error}`);
        }
    };

    return (
        <section className="bg-white rounded-sm w-full max-w-md p-5 space-y-5">
            <h1 className="text-center text-3xl font-semibold mb-10">Login</h1>
            <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-1">
                    <label htmlFor="email">Email:</label>
                    <InputBox
                        id='email'
                        placeholder="example@email.com"
                        type='email'
                        value={email} onChange={(e) => setEmail(e.target.value)}
                    />
                </div>

                <div className="space-y-1">
                    <label htmlFor="password">Password:</label>
                    <InputBox
                        id='password'
                        placeholder=""
                        type='password'
                        value={password} onChange={(e) => setPassword(e.target.value)}
                    />
                </div>

                <div className="flex items-center gap-2">
                    <input type="checkbox" id="keepLogedIn" className="size-4" checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} /> <label htmlFor="keepLogedIn">Keep me signed in</label>
                </div>

                <Button type="submit" text="Login" />
            </form>
            <p className="text-center"><Link to="/signup" className="underline">Forgot password?</Link></p>
            <p className="text-center">
                Don’t have an account?  <Link to="/signup" className="underline text-blue-800">Sign up</Link>
            </p>
        </section>
    );
};

export default Login;