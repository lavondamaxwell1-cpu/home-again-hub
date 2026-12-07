import { NavLink } from "react-router-dom";

export default function NavBar({ user, onLogout }) {
  const linkClass = ({ isActive }) =>
    `px-4 py-1.5 rounded-full text-sm font-medium ${
      isActive ? "bg-amber-300 text-green-950" : "text-white hover:bg-green-800"
    }`;

  return (
    <nav className="bg-green-950 text-white px-4 py-3 flex items-center justify-between sticky top-0">
      <span className="font-bold text-amber-300">Home Again Hub</span>
      <div className="flex items-center gap-2">
        <NavLink to="/" className={linkClass}>
          Directory
        </NavLink>
        <NavLink to="/checklist" className={linkClass}>
          First 30 Days
        </NavLink>
        <NavLink to="/suggest" className={linkClass}>
          Suggest
        </NavLink>
        {user ? (
          <>
            <NavLink to="/admin" className={linkClass}>
              Admin
            </NavLink>
            <button
              onClick={onLogout}
              className="px-4 py-1.5 rounded-full text-sm font-medium bg-white text-green-950 hover:bg-amber-100"
            >
              Sign out
            </button>
          </>
        ) : (
          <NavLink to="/signin" className={linkClass}>
            Sign in
          </NavLink>
        )}
      </div>
    </nav>
  );
}
