import { Link } from "react-router";
import ProfilePic from "../../components/common/ProfilePic"
import { useAuth } from "../../context/AuthContext"
import { path } from "../../constants/path";

const Profile = () => {
    document.title = 'Profile | Smart Repair';

    const { user, shopInfo } = useAuth();

    const userName = user?.username || "Smart Repair";
    const userEmail = user?.email || "smartrepair@contact.com";

    const shopName = shopInfo?.shopName || "Mobile Repair";
    const shopAddress = shopInfo?.shopAddress || "123 Main St, City, Country";

    return (
        <main className="bg-background w-full min-h-[100vh] p-5 space-y-3 mt-14">
            <section className="flex flex-col items-center justify-center gap-1 mt-3 p-5">
                <ProfilePic size='10' textSize="4xl" />
                <h2 className="text-2xl font-semibold mt-5">{userName}</h2>
                <p className="text-gray-600">{userEmail}</p>
                <Link to={path.editProfile} className="mt-4 px-5 py-2 bg-primary text-white  rounded-md">
                    Edit Profile
                </Link>
            </section>
            <section className="bg-card p-5 rounded-md shadow-md">
                <h3 className="text-xl font-semibold mb-4">Shop Information</h3>
                <p><span className="font-semibold">Shop Name:</span> {shopName}</p>
                <p><span className="font-semibold">Shop Address:</span> {shopAddress}</p>
            </section>
        </main>
    )
}

export default Profile