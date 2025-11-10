import { useAuth } from "../context/AuthContext";

const Dashboard = () => {

    const { logout } = useAuth()

    const userData = sessionStorage.getItem("user")
    const shopData = sessionStorage.getItem("shopInfo")

    let user = { username: "Default Name", email: "default@gmail.com" }
    let shopInfo = { email: "default@gmail.com", shopName: "Shop Name", shopAddress: "Shop Address" }

    if (userData && shopData) {
        user = JSON.parse(userData);
        shopInfo = JSON.parse(shopData);

    }

    return (
        <div className="bg-slate-200 w-full h-[100vh] p-5 space-y-3">
            <h1 className="text-xl">Welcome {user.username}</h1>
            <p>Shop Name: {shopInfo.shopName}, Address: {shopInfo.shopAddress}</p>
            <button onClick={logout} className="underline">Log Out</button>
        </div>
    )
}

export default Dashboard