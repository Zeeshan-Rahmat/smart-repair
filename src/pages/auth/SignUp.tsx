import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import { apiRequest } from "../../lib/api";
import InputBox from "../../components/common/InputBox";
import Button from "../../components/common/InputButton";
import { path } from "../../constants/path";
import Loading from "../../components/common/Loading";
import LinkText from "../../components/common/LinkText";
import type { AuthResponse } from "../../types/appTypes";
import ErrorAlert from "../../components/common/ErrorAlert";

const Signup = () => {
  document.title = "Signup | Smart Repair";

  const [isLoading, setIsLoading] = useState(false);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [error, setError] = useState("");

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [shopName, setShopName] = useState("");
  const [phone, setPhone] = useState("");
  const [shopAddress, setShopAddress] = useState("");

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const data = await apiRequest<AuthResponse>("/api/auth/register", {
        method: "POST",
        body: JSON.stringify({
          username,
          email,
          password,
          shopName,
          phone,
          shopAddress,
        }),
      });

      login(data.token, data.user, data.shopInfo);
      navigate(path.dashboard);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Registration failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Loading isLoading={isLoading}>
      <section className="p-5 space-y-4">
        <h1 className="text-center text-3xl font-semibold mb-4">
          Create Shop Account
        </h1>

        {error && <ErrorAlert message={error} onDismiss={() => setError("")} />}

        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="space-y-1">
            <label htmlFor="fullName">Owner Name:</label>
            <InputBox
              icon="person"
              id="fullName"
              placeholder="eg. Ahmad Shah"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          <div className="space-y-1">
            <label htmlFor="email">Email:</label>
            <InputBox
              icon="email"
              id="email"
              placeholder="eg. example@email.com"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="space-y-1">
            <label htmlFor="password">Password:</label>
            <InputBox
              icon="password"
              id="password"
              placeholder="At least 6 characters"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              isPasswordVisible={isPasswordVisible}
              setIsPasswordVisible={() =>
                setIsPasswordVisible(!isPasswordVisible)
              }
            />
          </div>

          <div className="space-y-1">
            <label htmlFor="shopName">Shop Name:</label>
            <input
              id="shopName"
              type="text"
              required
              placeholder="eg. TechFix Hangu"
              value={shopName}
              onChange={(e) => setShopName(e.target.value)}
              className="w-full rounded-md border border-border bg-input text-text-primary placeholder:text-text-muted px-3 py-2 focus:border-primary focus:outline-none"
            />
          </div>

          <div className="space-y-1">
            <label htmlFor="phone">Phone (optional):</label>
            <input
              id="phone"
              type="tel"
              placeholder="eg. 03001234567"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full rounded-md border border-border bg-input text-text-primary placeholder:text-text-muted px-3 py-2 focus:border-primary focus:outline-none"
            />
          </div>

          <div className="space-y-1">
            <label htmlFor="shopAddress">Shop Address (optional):</label>
            <input
              id="shopAddress"
              type="text"
              placeholder="eg. Main Bazaar"
              value={shopAddress}
              onChange={(e) => setShopAddress(e.target.value)}
              className="w-full rounded-md border border-border bg-input text-text-primary placeholder:text-text-muted px-3 py-2 focus:border-primary focus:outline-none"
            />
          </div>

          <Button type="submit" text="Create Account" />
        </form>

        <p className="text-center">
          Already have an account? <LinkText to={path.login} text="Login" />
        </p>
      </section>
    </Loading>
  );
};

export default Signup;
