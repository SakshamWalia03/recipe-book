import { useState } from "react";
import { NavLink } from "react-router-dom";

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/recipes", label: "Recipes" },
  { to: "/create", label: "+ Create" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="border-b-4 border-black bg-black px-6 py-4">
      <div className="max-w-6xl mx-auto flex items-center justify-between">

        {/* Brand */}
        <span className="text-yellow-400 text-lg font-black uppercase tracking-widest">
          RecipeBook
        </span>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-2">
          {LINKS.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              className={({ isActive }) =>
                `px-4 py-2 text-xs font-black uppercase tracking-widest border-2 border-transparent transition-all duration-150 ${
                  isActive
                    ? "bg-yellow-400 text-black border-yellow-400"
                    : "text-yellow-400 hover:bg-yellow-400 hover:text-black hover:border-yellow-400"
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </div>

        {/* Hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden flex flex-col gap-1.5 p-2 border-2 border-yellow-400"
          aria-label="Toggle menu"
        >
          <span className={`block w-5 h-0.5 bg-yellow-400 transition-all duration-200 ${open ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block w-5 h-0.5 bg-yellow-400 transition-all duration-200 ${open ? "opacity-0" : ""}`} />
          <span className={`block w-5 h-0.5 bg-yellow-400 transition-all duration-200 ${open ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>

      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden mt-4 flex flex-col border-t-2 border-yellow-400 pt-4 gap-1">
          {LINKS.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `px-4 py-3 text-xs font-black uppercase tracking-widest border-2 border-transparent transition-all duration-150 ${
                  isActive
                    ? "bg-yellow-400 text-black border-yellow-400"
                    : "text-yellow-400 hover:bg-yellow-400 hover:text-black hover:border-yellow-400"
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;