import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Button from "../components/Button";
import InputBox from "../components/InputBox";

const Login = () => {
    document.title = 'Login | Smart Repair';

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const success = login(email, password);
        if (success) navigate("/");
        else setError("Invalid email or password");
    };

    return (
        <main className="flex justify-center items-center w-full h-[100vh] bg-gray-300" >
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
                        <input type="checkbox" id="keepLogedIn" className="size-4" /> <label htmlFor="keepLogedIn">Keep me signed in</label>
                    </div>

                    <Button type="submit" text="Login" />
                </form>
                <p className="text-center"><Link to="/signup" className="underline">Forgot password?</Link></p>
                <p className="text-center">
                    Don’t have an account?  <Link to="/signup" className="underline text-blue-800">Sign up</Link>
                </p>
            </section>
            {error && <p style={{ color: "red" }}>{error}</p>}
        </main>
    );
};

export default Login;