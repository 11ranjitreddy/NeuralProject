import { NavLink } from "react-router-dom";
import { useTheme } from "../contexts/ThemeContext";
import { useAuth } from "../contexts/AuthContext";

const linkBase = "text-sm font-medium transition hover:text-aurora-500";

const Navbar = () => {
  const { mode, toggle } = useTheme();
  const { isAuthenticated, logout } = useAuth();

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/80 backdrop-blur">
      <nav className="mx-auto flex max-w-[1600px] items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-2xl bg-gradient-to-tr from-brand-500 to-aurora-500 shadow-glow" />
          <div>
            <p className="text-lg font-semibold text-white">NeuroVision</p>
            <p className="text-xs text-slate-400">AI Diagnostics Platform</p>
          </div>
        </div>
        <div className="hidden items-center gap-6 md:flex">
          <NavLink className={linkBase} to="/">
            Home
          </NavLink>
          <NavLink className={linkBase} to="/dashboard">
            Dashboard
          </NavLink>
          <NavLink className={linkBase} to="/upload">
            Upload
          </NavLink>
          <NavLink className={linkBase} to="/about">
            About
          </NavLink>
          <NavLink className={linkBase} to="/contact">
            Contact
          </NavLink>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={toggle}
            className="rounded-full border border-white/10 px-3 py-2 text-xs text-slate-300 transition hover:border-aurora-500"
          >
            {mode === "dark" ? "Light" : "Dark"}
          </button>
          {isAuthenticated ? (
            <button
              onClick={logout}
              className="rounded-full bg-white px-4 py-2 text-xs font-semibold text-slate-900 transition hover:bg-aurora-500"
            >
              Logout
            </button>
          ) : (
            <>
              <NavLink
                className="rounded-full border border-white/20 px-4 py-2 text-xs font-semibold text-white transition hover:border-aurora-500"
                to="/login"
              >
                Login
              </NavLink>
              <NavLink
                className="rounded-full bg-white px-4 py-2 text-xs font-semibold text-slate-900 transition hover:bg-aurora-500"
                to="/signup"
              >
                Signup
              </NavLink>
            </>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
