import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth, type ShopInfo, type User } from "../../contexts/AuthContext";
import { apiRequest } from "../../lib/api";
import InputButton from "../../components/common/InputButton";
import InputBox from "../../components/common/InputBox";
import { path } from "../../constants/path";
import Loading from "../../components/common/Loading";
import LinkText from "../../components/common/LinkText";

interface AuthResponse {
  message: string;
  token: string;
  user: User;
  shopInfo: ShopInfo | null;
}

const Login = () => {
  document.title = "Login | Smart Repair";

  const [isLoading, setIsLoading] = useState(false);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [error, setError] = useState("");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const data = await apiRequest<AuthResponse>("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });

      login(data.token, data.user, data.shopInfo);
      navigate(path.dashboard);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Loading isLoading={isLoading}>
      <section className="p-5 space-y-5">
        <h1 className="text-center text-3xl font-semibold mb-6">Login</h1>

        {error && (
          <div className="rounded-md bg-red-50 border border-red-200 px-3 py-2 text-sm text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <label htmlFor="email">Email:</label>
            <InputBox
              icon="email"
              id="email"
              placeholder="example@email.com"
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
              placeholder="Enter password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              isPasswordVisible={isPasswordVisible}
              setIsPasswordVisible={() =>
                setIsPasswordVisible(!isPasswordVisible)
              }
            />
          </div>

          <InputButton type="submit" text="Login" />
        </form>

        <p className="text-center">
          Don’t have an account? <LinkText to={path.signup} text="Sign up" />
        </p>
      </section>
    </Loading>
  );
};

export default Login;
