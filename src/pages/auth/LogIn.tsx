import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import InputButton from "../../components/common/InputButton";
import InputBox from "../../components/common/InputBox";
import { path } from "../../constants/path";
import Loading from "../../components/common/Loading";
import LinkText from "../../components/common/LinkText";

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

    const [isLoading, setIsLoading] = useState(false);
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [rememberMe, setRememberMe] = useState(false)
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            setIsLoading(true);
            const logInResult = await logInUser(email, password);

            if (logInResult instanceof Error) {
                setIsLoading(false);
                alert(`Log-in error: ${logInResult.message}`);
                return;
            }

            if (logInResult.statusCode === 200 || logInResult.statusCode === 201) {
                setIsLoading(false);
                alert(logInResult.message);

                login(logInResult.user, logInResult.shopInfo, logInResult.token)
                navigate(path.dashboard);

            } else {
                setIsLoading(false);
                alert(`Login failed: ${logInResult.message}`);
            }

        } catch (error) {
            setIsLoading(false);
            alert(`An unexpected error occurred: ${error}`);
        }
    };

    return (
        <Loading isLoading={isLoading}>
            <section className="p-5 space-y-5">
                <h1 className="text-center text-3xl font-semibold mb-10">Login</h1>
                <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="space-y-1">
                        <label htmlFor="email">Email:</label>
                        <InputBox
                            icon="email"
                            id='email'
                            placeholder="example@email.com"
                            type='email'
                            value={email} onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>

                    <div className="space-y-1">
                        <label htmlFor="password">Password:</label>
                        <InputBox
                            icon="password"
                            id='password'
                            placeholder=""
                            type='password'
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            isPasswordVisible={isPasswordVisible}
                            setIsPasswordVisible={() => setIsPasswordVisible(!isPasswordVisible)}
                        />
                    </div>

                    <div className="flex items-center gap-2">
                        <input
                            type="checkbox"
                            id="keepLogedIn"
                            className="size-4"
                            checked={rememberMe}
                            onChange={(e) => setRememberMe(e.target.checked)}
                        /> <label htmlFor="keepLogedIn">Keep me signed in</label>
                    </div>

                    <InputButton type="submit" text="Login" />
                </form>
                <p className="text-center"><LinkText to={path.signup} text="Forget password" /></p>
                <p className="text-center">
                    Don’t have an account?  <LinkText to={path.signup} text="Sign up" />
                </p>
            </section>
        </Loading>
    );
};

export default Login;