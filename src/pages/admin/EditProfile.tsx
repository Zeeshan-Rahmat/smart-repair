import { useState } from "react";
import InputBox from "../../components/common/InputBox";
import ProfilePic from "../../components/common/ProfilePic"
import { useAuth } from "../../context/AuthContext"
import InputButton from "../../components/common/InputButton";

const EditProfile = () => {
    document.title = 'Edit Profile | Smart Repair';

    const { user } = useAuth();

    const [username, setUsername] = useState("");
    const [shopName, setShopName] = useState("");
    const [shopAddress, setShopAddress] = useState("");

    const userName = user?.username || "Smart Repair";
    const userEmail = user?.email || "smartrepair@contact.com";

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        // Handle profile update logic here
        alert(`Profile updated:\nName: ${username}\nEmail: ${userEmail}`);
    }

    return (
        <main className="bg-background w-full min-h-[100vh] p-5 space-y-3 mt-14">
            <section className="flex flex-col items-center justify-center gap-1 mt-3 p-5">
                <ProfilePic size='10' textSize="4xl" />
                <h2 className="text-2xl font-semibold mt-5">{userName}</h2>
                <p className="text-gray-600">{userEmail}</p>
            </section>
            <section className="bg-card p-5 rounded-md shadow-md max-w-[500px] mx-auto">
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

                    <InputButton type="submit" text="SAVE" />
                </form>
            </section>
        </main>
    )
}

export default EditProfile