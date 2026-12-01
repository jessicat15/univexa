import { Link, NavLink } from "react-router";

const linkClass = ({ isActive }) =>
  `text-sm font-medium transition-colors ${
    isActive ? "text-brand-600" : "text-slate-600 hover:text-brand-600"
  }`;

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-3 sm:px-4">
        <Link to="/" className="flex shrink-0 items-center gap-2">
          <img src="/favicon.svg" alt="Univexa logo" className="h-8 w-8 sm:h-9 sm:w-9" />
          <span className="text-lg font-bold text-brand-800 sm:text-xl">Univexa</span>
        </Link>

        <div className="flex items-center gap-3 sm:gap-6">
          <NavLink to="/" end className={(state) => `hidden sm:inline ${linkClass(state)}`}>
            Home
          </NavLink>
          <NavLink to="/login" className={linkClass}>
            Login
          </NavLink>
          <Link
            to="/register"
            className="rounded-lg bg-accent-500 px-3 py-2 text-sm font-semibold text-white hover:bg-accent-600 sm:px-4"
          >
            Register
          </Link>
        </div>
      </nav>
    </header>
  );
}