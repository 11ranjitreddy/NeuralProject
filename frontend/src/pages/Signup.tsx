import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { registerUser } from "../services/auth";
import { useAuth } from "../contexts/AuthContext";
import Loader from "../components/Loader";

const Signup = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const response = await registerUser({ name, email, password });
      login(response.access_token, response.user);
      navigate("/dashboard");
    } catch (err: any) {
      setError(err?.response?.data?.detail || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-[calc(100vh-160px)] px-6 py-16">
      <div className="mx-auto grid max-w-[1600px] items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-slate-400">
            Onboard Clinic
          </p>
          <h2 className="mt-4 text-4xl font-semibold">Create your account</h2>
          <p className="mt-4 max-w-xl text-slate-300">
            Launch secure AI diagnostics with patient-centric tracking and
            analytics.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-sm font-semibold text-white">Protected routes</p>
              <p className="mt-2 text-xs text-slate-400">
                JWT-secured pages for clinical teams and researchers.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-sm font-semibold text-white">History tracking</p>
              <p className="mt-2 text-xs text-slate-400">
                All predictions stored with timestamps and confidence.
              </p>
            </div>
          </div>
        </div>
        <form
          onSubmit={handleSubmit}
          className="glass-panel mx-auto w-full max-w-md rounded-3xl p-8"
        >
          <h3 className="text-xl font-semibold">Signup</h3>
          <p className="mt-2 text-sm text-slate-400">
            Already have an account?{" "}
            <NavLink className="text-aurora-500" to="/login">
              Login
            </NavLink>
          </p>
          <div className="mt-6 space-y-4">
            <input
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-aurora-500"
              placeholder="Full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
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
            <Loader label="Creating account" />
          ) : (
            <button
              type="submit"
              className="mt-6 w-full rounded-full bg-white px-4 py-3 text-sm font-semibold text-slate-900 transition hover:bg-aurora-500"
            >
              Create account
            </button>
          )}
        </form>
      </div>
    </section>
  );
};

export default Signup;
