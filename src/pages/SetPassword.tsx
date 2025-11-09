import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button";
import InputBox from "../components/InputBox";
import { useAuth } from "../context/AuthContext";

const SetPassword = () => {
    document.title = 'Set Password | Smart Repair';

    const { registerUser } = useAuth()

    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // const success = login(email, password, rememberMe);
        // if (success) navigate("/");
        // else setError("Invalid email or password");
        if (password === confirmPassword) {
            registerUser(password);
            navigate('/login')
        } else {
            setError('Password and Confirm Password Does Not Match')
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