import { Link, NavLink } from "react-router-dom";

export default function Header() {
  return (
    <header className="shadow sticky top-0 z-50 bg-white">
      <nav className="max-w-screen-xl mx-auto flex justify-between items-center px-6 py-4">
        {/* Logo */}
        <Link to="/" className="flex items-center">
          <img
            src="https://alexharkness.com/wp-content/uploads/2020/06/logo-2.png"
            alt="Logo"
            className="h-10"
          />
          <span className="ml-2 font-bold text-xl text-orange-700">
            MyWebsite
          </span>
        </Link>

        {/* Navigation */}
        <ul className="flex gap-6 text-gray-700 font-medium">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive ? "text-orange-700 font-semibold" : "hover:text-orange-700"
              }
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                isActive ? "text-orange-700 font-semibold" : "hover:text-orange-700"
              }
            >
              About
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                isActive ? "text-orange-700 font-semibold" : "hover:text-orange-700"
              }
            >
              Contact
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}
