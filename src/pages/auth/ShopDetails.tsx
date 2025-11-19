import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import InputBox from "../../components/common/InputBox";
import InputButton from "../../components/common/InputButton";
import { path } from "../../constants/path";
import Loading from "../../components/common/Loading";
import LinkText from "../../components/common/LinkText";

const ShopDetails = () => {
    document.title = 'Shop Details | Smart Repair';

    const [shopName, setShopName] = useState("");
    const [shopAddress, setShopAddress] = useState("");

    const { shopInfoAdded } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        shopInfoAdded(shopName, shopAddress);
        navigate(path.congrats)
    };



    return (
        <Loading>
            <section className="p-5 space-y-5">
                <h1 className="text-center text-3xl font-semibold mb-10">Shop Details</h1>
                <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="space-y-1">
                        <label htmlFor="shopName">Shop Name:</label>
                        <InputBox
                            icon="shop"
                            id='shopName'
                            placeholder="eg. Smart Repair"
                            type='text'
                            value={shopName} onChange={(e) => setShopName(e.target.value)}
                        />
                    </div>

                    <div className="space-y-1">
                        <label htmlFor="shopAddress">Shop Address:</label>
                        <InputBox
                            icon="address"
                            id='shopAddress'
                            placeholder="eg. Malir, Karachi"
                            type='text'
                            value={shopAddress} onChange={(e) => setShopAddress(e.target.value)}
                        />
                    </div>

                    <InputButton type="submit" text="Create Account" />
                </form>
                <p className="text-center">
                    Already have an account? <LinkText to={path.login} text="Login" />
                </p>
            </section>
        </Loading>
    );
};

export default ShopDetails;