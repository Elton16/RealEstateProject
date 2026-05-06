import { NavLink } from "react-router-dom";

function Navbar() {
  const linkClass = ({ isActive }) => `
  rounded-xl px-4 py-2 bg-red text-sm font-medium transition ${
    isActive ? "bg-black text-white" : "bg-gray-100"
  }
  `;

  return (
    <header className="border-b border-gray-200 bg-gray-100">
      <div className="mx-auto flex items-center justify-between max-w-6xl px-4 py-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">React</h1>
          <p className="text-sm text-gray-500">React Route</p>
        </div>

        <nav className="flex gap-2">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `${linkClass} ${isActive ? "text-blue-600 font-semibold" : "text-gray-700"}`
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/properties"
            className={({ isActive }) =>
              `${linkClass} ${isActive ? "text-blue-600 font-semibold" : "text-gray-700"}`
            }
          >
            Properties
          </NavLink>

          <NavLink
            to="/myproperties"
            className={({ isActive }) =>
              `${linkClass} ${isActive ? "text-blue-600 font-semibold" : "text-gray-700"}`
            }
          >
            MyProperties
          </NavLink>

          <NavLink
            to="/addproperties"
            className={({ isActive }) =>
              `${linkClass} ${isActive ? "text-blue-600 font-semibold" : "text-gray-700"}`
            }
          >
            AddProperties
          </NavLink>

          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              `${linkClass} ${isActive ? "text-blue-600 font-semibold" : "text-gray-700"}`
            }
          >
            Dashboard
          </NavLink>

          <NavLink
            to="/login"
            className={({ isActive }) =>
              `${linkClass} ${isActive ? "text-blue-600 font-semibold" : "text-gray-700"}`
            }
          >
            Login
          </NavLink>

          <NavLink
            to="/register"
            className={({ isActive }) =>
              `${linkClass} ${isActive ? "text-blue-600 font-semibold" : "text-gray-700"}`
            }
          >
            Register
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
