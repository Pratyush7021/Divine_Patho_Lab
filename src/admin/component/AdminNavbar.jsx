
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Activity,
  ChevronDown,
  LogOut,
  Menu,
  X,
} from "lucide-react";

const AdminNavbar = () => {
  const [dropdown, setDropdown] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  const navigate = useNavigate();

  const bookings = [
    { name: "Thyrocare", path: "/admin/thyrocare" },
    { name: "Clinic", path: "/admin/clinic" },
    { name: "Dr. Lal", path: "/admin/drlal" },
    { name: "Hy Patho Lab", path: "/admin/hypatho" },
  ];

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    navigate("/");
  };

  return (
    <nav className="bg-white shadow-sm border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-5 h-20 flex items-center justify-between">

        <Link
          to="/admin/dashboard"
          className="flex items-center gap-3"
        >
          <div className="bg-red-700 text-white p-2 rounded-lg">
            <Activity size={25} />
          </div>

          <div>
            <h1 className="text-xl font-bold text-gray-900">
              DIVINE PATHO
            </h1>
            <p className="text-xs text-red-700 font-semibold tracking-wider">
              ADMIN PANEL
            </p>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-7">

          <Link
            to="/admin/dashboard"
            className="font-medium text-gray-700 hover:text-red-700"
          >
            Dashboard
          </Link>

          <div className="relative">
            <button
              onClick={() => setDropdown(!dropdown)}
              className="flex items-center gap-2 font-medium text-gray-700 hover:text-red-700"
            >
              Bookings
              <ChevronDown size={18} />
            </button>

            {dropdown && (
              <div className="absolute top-10 left-0 w-52 bg-white shadow-xl border rounded-lg py-2">
                {bookings.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setDropdown(false)}
                    className="block px-4 py-3 text-gray-700 hover:bg-red-50 hover:text-red-700"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 bg-red-700 hover:bg-red-800 text-white px-5 py-2.5 rounded-lg font-semibold"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>

        <button
          className="md:hidden text-gray-700"
          onClick={() => setMobileMenu(!mobileMenu)}
        >
          {mobileMenu ? <X size={27} /> : <Menu size={27} />}
        </button>
      </div>

      {mobileMenu && (
        <div className="md:hidden bg-white border-t p-4 space-y-2">
          <Link
            to="/admin/dashboard"
            onClick={() => setMobileMenu(false)}
            className="block p-3 hover:bg-red-50 rounded-lg"
          >
            Dashboard
          </Link>

          <p className="px-3 pt-2 font-semibold text-gray-500">
            BOOKINGS
          </p>

          {bookings.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setMobileMenu(false)}
              className="block p-3 hover:bg-red-50 rounded-lg"
            >
              {item.name}
            </Link>
          ))}

          <button
            onClick={handleLogout}
            className="w-full flex justify-center items-center gap-2 bg-red-700 text-white p-3 rounded-lg"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      )}
    </nav>
  );
};

export default AdminNavbar;
