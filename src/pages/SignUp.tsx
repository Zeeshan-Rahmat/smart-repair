import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import InputBox from "../components/InputBox";
import Button from "../components/Button";

const Signup = () => {
    document.title = 'Signup | Smart Repair';

    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");

    const { signup } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        signup(username, email);
        navigate("/shop_details");
    };



    return (
        <section className="bg-white rounded-sm w-full max-w-md p-5 space-y-5">
            <h1 className="text-center text-3xl font-semibold mb-10">Signup</h1>
            <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-1">
                    <label htmlFor="fullName">Full Name:</label>
                    <InputBox
                        id='fullName'
                        placeholder="eg. Ahmad Shah"
                        type='text'
                        value={username} onChange={(e) => setUsername(e.target.value)}
                    />
                </div>

                <div className="space-y-1">
                    <label htmlFor="email">Email:</label>
                    <InputBox
                        id='email'
                        placeholder="eg. example@email.com"
                        type='email'
                        value={email} onChange={(e) => setEmail(e.target.value)}
                    />
                </div>

                <Button type="submit" text="NEXT" />
            </form>
            <p className="text-center">
                Already have an account? <Link to="/login" className="underline text-blue-800">Login</Link>
            </p>
        </section>
    );
};

export default Signup;