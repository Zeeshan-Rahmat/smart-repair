import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";
import InputBox from "../components/InputBox";
import Button from "../components/Button";

const ShopDetails = () => {
    document.title = 'Signup | Smart Repair';

    const [shopName, setShopName] = useState("");
    const [shopAddress, setShopAddress] = useState("");

    // const { signup } = useAuth();
    // const navigate = useNavigate();

    // const handleSubmit = (e: React.FormEvent) => {
    //     e.preventDefault();
    //     signup(username, email);
    //     navigate("/");
    // };



    return (
        <main className="flex justify-center items-center w-full h-[100vh] bg-gray-300" >
            <section className="bg-white rounded-sm w-full max-w-md p-5 space-y-5">
                <h1 className="text-center text-3xl font-semibold mb-10">Shop Details</h1>
                <div className="space-y-5">
                    <div className="space-y-1">
                        <label htmlFor="shopName">Shop Name:</label>
                        <InputBox
                            id='shopName'
                            placeholder="eg. Smart Repair"
                            type='text'
                            value={shopName} onChange={(e) => setShopName(e.target.value)}
                        />
                    </div>

                    <div className="space-y-1">
                        <label htmlFor="shopAddress">Email:</label>
                        <InputBox
                            id='shopAddress'
                            placeholder="Malir, Karachi"
                            type='text'
                            value={shopAddress} onChange={(e) => setShopAddress(e.target.value)}
                        />
                    </div>

                    <Button type="submit" text="Create Account" />
                </div>
                <p className="text-center">
                    Already have an account? <Link to="/login" className="underline text-blue-800">Login</Link>
                </p>
            </section>
        </main>
    );
};

export default ShopDetails;