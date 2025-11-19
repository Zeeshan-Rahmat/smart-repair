import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import InputBox from "../../components/common/InputBox";
import Button from "../../components/common/InputButton";
import { path } from "../../constants/path";
import Loading from "../../components/common/Loading";
import LinkText from "../../components/common/LinkText";

interface CheckEmail {
    statusCode: number;
    message: string;
}

async function checkEmail(email: string): Promise<CheckEmail | Error> {

    const BASE_URL = import.meta.env.VITE_API_BASE_URL;

    if (!BASE_URL) {
        throw new Error("VITE_API_BASE_URL is not defined in environment variables.");
    }

    try {
        const res = await fetch(`${BASE_URL}/auth/check-email`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email: email })
        });

        const statusCode = res.status;
        const jsonData = await res.json();

        return { statusCode, message: jsonData.message };
    } catch (error) {
        return error as Error;
    }
}

const Signup = () => {
    document.title = 'Signup | Smart Repair';

    const [isLoading, setIsLoading] = useState(false);

    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");

    const { signup } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = (e: React.FormEvent) => {
        setIsLoading(true);
        e.preventDefault();
        checkEmail(email).then((result) => {
            if (result instanceof Error) {
                setIsLoading(false);
                alert(`An error occurred:, ${result}`);
            } else {
                if (result.statusCode === 200 || result.statusCode === 201) {
                    setIsLoading(false);
                    alert(result.message)
                    signup(username, email)
                    navigate(path.shopDetails)
                } else {
                    setIsLoading(false);
                    alert(result.message)
                }
            }
        });
    };



    return (
        <Loading isLoading={isLoading}>
            <section className="p-5 space-y-5">
                <h1 className="text-center text-3xl font-semibold mb-10">Signup</h1>
                <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="space-y-1">
                        <label htmlFor="fullName">Full Name:</label>
                        <InputBox
                            icon="person"
                            id='fullName'
                            placeholder="eg. Ahmad Shah"
                            type='text'
                            value={username} onChange={(e) => setUsername(e.target.value)}
                        />
                    </div>

                    <div className="space-y-1">
                        <label htmlFor="email">Email:</label>
                        <InputBox
                            icon="email"
                            id='email'
                            placeholder="eg. example@email.com"
                            type='email'
                            value={email} onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>

                    <Button type="submit" text="NEXT" />
                </form>
                <p className="text-center">
                    Already have an account? <LinkText to={path.login} text="Login" />
                </p>
            </section>
        </Loading>
    );
};

export default Signup;