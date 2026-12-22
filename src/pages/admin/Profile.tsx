import { Link } from "react-router-dom";
import ProfilePic from "../../components/common/ProfilePic";
import { useAuth } from "../../contexts/AuthContext";
import { path } from "../../constants/path";

const Profile = () => {
  document.title = "Profile | Smart Repair";

  const { user, shopInfo } = useAuth();

  return (
    <main className="bg-background w-full min-h-screen p-5 space-y-5 mt-14">
      <section className="flex flex-col items-center justify-center gap-1 py-6 bg-card border border-border rounded-lg">
        <ProfilePic size="10" textSize="4xl" />
        <h2 className="text-2xl font-semibold mt-4">
          {user?.username || "Owner"}
        </h2>
        <p className="text-sm text-text-muted">{user?.email || "—"}</p>
        <Link
          to={path.editProfile}
          className="mt-4 px-5 py-2 bg-primary text-white text-sm font-medium rounded-md hover:opacity-90 transition-opacity"
        >
          Edit Shop Profile
        </Link>
      </section>

      <section className="bg-card border border-border p-5 rounded-lg max-w-2xl mx-auto space-y-3">
        <h3 className="text-lg font-semibold border-b border-border pb-2">
          Shop Information
        </h3>
        <div className="space-y-2 text-sm">
          <p>
            <span className="font-medium text-text-muted">Shop Name:</span>{" "}
            <span className="font-medium">{shopInfo?.shopName || "—"}</span>
          </p>
          <p>
            <span className="font-medium text-text-muted">Phone:</span>{" "}
            <span>{shopInfo?.phone || "—"}</span>
          </p>
          <p>
            <span className="font-medium text-text-muted">Shop Address:</span>{" "}
            <span>{shopInfo?.shopAddress || "—"}</span>
          </p>
        </div>
      </section>
    </main>
  );
};

export default Profile;
