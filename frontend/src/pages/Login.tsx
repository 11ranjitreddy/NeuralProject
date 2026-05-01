import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { loginUser } from "../services/auth";
import { useAuth } from "../contexts/AuthContext";
import Loader from "../components/Loader";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const response = await loginUser({ email, password });
      login(response.access_token, response.user);
      navigate("/dashboard");
    } catch (err: any) {
      setError(err?.response?.data?.detail || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-[calc(100vh-160px)] px-6 py-16">
      <div className="mx-auto grid max-w-[1600px] items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-slate-400">
            Secure Access
          </p>
          <h2 className="mt-4 text-4xl font-semibold">Welcome back</h2>
          <p className="mt-4 max-w-xl text-slate-300">
            Access your secure NeuroVision dashboard and continue diagnostic
            workflows with encrypted records and audit-ready logs.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-sm font-semibold text-white">Realtime AI</p>
              <p className="mt-2 text-xs text-slate-400">
                Fast inference with cached CNN loading for low latency.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-sm font-semibold text-white">Audit trails</p>
              <p className="mt-2 text-xs text-slate-400">
                Each prediction is linked to users for traceability.
              </p>
            </div>
          </div>
        </div>
        <form
          onSubmit={handleSubmit}
          className="glass-panel mx-auto w-full max-w-md rounded-3xl p-8"
        >
          <h3 className="text-xl font-semibold">Login</h3>
          <p className="mt-2 text-sm text-slate-400">
            New here?{" "}
            <NavLink className="text-aurora-500" to="/signup">
              Create account
            </NavLink>
          </p>
          <div className="mt-6 space-y-4">
            <input
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-aurora-500"
              placeholder="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-aurora-500"
              placeholder="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          {error && <p className="mt-4 text-sm text-red-400">{error}</p>}
          {loading ? (
            <Loader label="Authenticating" />
          ) : (
            <button
              type="submit"
              className="mt-6 w-full rounded-full bg-white px-4 py-3 text-sm font-semibold text-slate-900 transition hover:bg-aurora-500"
            >
              Sign in
            </button>
          )}
        </form>
      </div>
    </section>
  );
};

export default Login;
