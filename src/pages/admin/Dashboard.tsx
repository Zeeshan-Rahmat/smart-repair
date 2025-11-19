import CustomerContainer from "../../components/CustomerContainer"
import DetailsCard from "../../components/DetailsCard"

const Dashboard = () => {
    document.title = 'Dashboard | Smart Repair';

    // const userData = sessionStorage.getItem("user")
    // const shopData = sessionStorage.getItem("shopInfo")

    // let user = { username: "Default Name", email: "default@gmail.com" }
    // let shopInfo = { email: "default@gmail.com", shopName: "Shop Name", shopAddress: "Shop Address" }

    // if (userData && shopData) {
    //     user = JSON.parse(userData);
    //     shopInfo = JSON.parse(shopData);
    // }

    return (
        <main className="bg-background w-full min-h-[100vh] p-5 space-y-3 mt-14">
            <section className="grid grid-cols-2 lg:grid-cols-4 gap-5 border-b-2 border-border pb-5 mb-5">
                <DetailsCard text="Invoice" numbers={0} />
                <DetailsCard text="Customers" numbers={0} />
                <DetailsCard text="Workers" numbers={1} />
                <DetailsCard text="Messages" numbers={100} />
            </section>
            <section>
                <CustomerContainer />
            </section>
        </main>
    )
}

export default Dashboard