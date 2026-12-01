import { Link, NavLink } from "react-router";

const linkClass = ({ isActive }) =>
  `text-sm font-medium transition-colors ${
    isActive ? "text-brand-600" : "text-slate-600 hover:text-brand-600"
  }`;

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2">
          <img src="/favicon.svg" alt="Univexa logo" className="h-9 w-9" />
          <span className="text-xl font-bold text-brand-800">Univexa</span>
        </Link>

        <div className="flex items-center gap-6">
          <NavLink to="/" end className={linkClass}>
            Home
          </NavLink>
          <NavLink to="/login" className={linkClass}>
            Login
          </NavLink>
          <Link
            to="/register"
            className="rounded-lg bg-accent-500 px-4 py-2 text-sm font-semibold text-white hover:bg-accent-600"
          >
            Register
          </Link>
        </div>
      </nav>
    </header>
  );
}