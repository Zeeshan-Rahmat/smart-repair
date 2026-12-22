import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ProfilePic from "../../components/common/ProfilePic";
import BackButton from "../../components/common/BackButton";
import ErrorAlert from "../../components/common/ErrorAlert";
import { useAuth } from "../../contexts/AuthContext";
import { apiRequest } from "../../lib/api";
import { path } from "../../constants/path";
import type { ShopInfo } from "../../types/appTypes";

const EditProfile = () => {
  document.title = "Edit Profile | Smart Repair";

  const { user, shopInfo, updateShopInfo } = useAuth();
  const navigate = useNavigate();

  const [shopName, setShopName] = useState("");
  const [phone, setPhone] = useState("");
  const [shopAddress, setShopAddress] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    if (shopInfo) {
      setShopName(shopInfo.shopName || "");
      setPhone(shopInfo.phone || "");
      setShopAddress(shopInfo.shopAddress || "");
    }
  }, [shopInfo]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setSaving(true);

    try {
      const data = await apiRequest<{ message: string; shopInfo: ShopInfo }>(
        "/api/auth/shop",
        {
          method: "PATCH",
          body: JSON.stringify({ shopName, phone, shopAddress }),
        },
      );

      updateShopInfo(data.shopInfo);
      setSuccess("Shop profile updated successfully.");
      setTimeout(() => navigate(path.profile), 600);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to update shop profile",
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <main className="bg-background w-full min-h-screen p-5 space-y-5 mt-14">
      <div className="flex items-center justify-between">
        <BackButton to={path.profile} />
      </div>

      <section className="flex flex-col items-center justify-center gap-1 py-4">
        <ProfilePic size="10" textSize="4xl" />
        <h2 className="text-2xl font-semibold mt-3">
          {user?.username || "Owner"}
        </h2>
        <p className="text-sm text-text-muted">{user?.email || "—"}</p>
      </section>

      <section className="bg-card border border-border p-5 rounded-lg max-w-[500px] mx-auto space-y-4">
        <h3 className="text-lg font-semibold border-b border-border pb-2">
          Edit Shop Details
        </h3>

        <ErrorAlert message={error} onDismiss={() => setError("")} />

        {success && (
          <div className="rounded-md bg-success/15 border border-success/35 text-success px-4 py-2.5 text-sm">
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <label htmlFor="shopName" className="text-sm font-medium">
              Shop Name *
            </label>
            <input
              id="shopName"
              type="text"
              required
              placeholder="e.g. TechFix Hangu"
              value={shopName}
              onChange={(e) => setShopName(e.target.value)}
              className="w-full rounded-md border border-border bg-input text-text-primary placeholder:text-text-muted px-3 py-2 text-sm focus:outline-none focus:border-primary"
            />
          </div>

          <div className="space-y-1">
            <label htmlFor="phone" className="text-sm font-medium">
              Phone
            </label>
            <input
              id="phone"
              type="tel"
              placeholder="e.g. 03001234567"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full rounded-md border border-border bg-input text-text-primary placeholder:text-text-muted px-3 py-2 text-sm focus:outline-none focus:border-primary"
            />
          </div>

          <div className="space-y-1">
            <label htmlFor="shopAddress" className="text-sm font-medium">
              Shop Address
            </label>
            <input
              id="shopAddress"
              type="text"
              placeholder="e.g. Main Bazaar, Hangu"
              value={shopAddress}
              onChange={(e) => setShopAddress(e.target.value)}
              className="w-full rounded-md border border-border bg-input text-text-primary placeholder:text-text-muted px-3 py-2 text-sm focus:outline-none focus:border-primary"
            />
          </div>

          <button
            type="submit"
            disabled={saving}
            className="w-full py-2 px-4 rounded-md bg-primary text-white text-sm font-medium hover:opacity-90 disabled:opacity-50 cursor-pointer"
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </form>
      </section>
    </main>
  );
};

export default EditProfile;
