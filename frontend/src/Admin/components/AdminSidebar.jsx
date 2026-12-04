
import React from "react";
import { NavLink, useNavigate } from "react-router-dom";

function AdminSidebar({ onClose }) {

  const navigate = useNavigate();

  const menuItems = [
    { name: "Dashboard", path: "/admin/dashboard", icon: "🏠" },
    { name: "Destinations", path: "/admin/destinations", icon: "🌍" },
    { name: "Packages", path: "/admin/packages", icon: "🧳" },
    { name: "Bookings", path: "/admin/bookings", icon: "📅" },
    { name: "Users", path: "/admin/users", icon: "👥" },
    { name: "Reviews", path: "/admin/reviews", icon: "⭐" },
    { name: "Contact Messages", path: "/admin/contacts", icon: "✉️" }
  ];

  // Admin Logout
  const handleLogout = () => {

    const confirmLogout = window.confirm(
      "Are you sure you want to logout?"
    );

    if (!confirmLogout) return;

    // Clear Admin Token
    sessionStorage.removeItem("adminToken");
    localStorage.removeItem("adminToken");

    // Remove Admin User Data
    const user = JSON.parse(localStorage.getItem("user") || "null");

    if (user?.role === "admin") {
      localStorage.removeItem("user");
      localStorage.removeItem("token");
    }

    // Close Mobile Sidebar
    if (onClose) {
      onClose();
    }

    // Redirect to User Home Page
    navigate("/", { replace: true });
  };

  return (
    <div className="w-64 min-h-screen bg-[#17152F] text-white p-5 flex flex-col">

      {/* Logo */}
      <h2 className="text-2xl font-bold text-center mb-2">
        Travel<span className="text-orange-400">Vista</span>
      </h2>

      <p className="text-center text-gray-400 text-sm mb-10">
        Admin Panel
      </p>

      {/* Menu Items */}
      <nav className="space-y-3 flex-1">

        {menuItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            onClick={onClose}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                isActive
                  ? "bg-orange-500 text-white shadow-lg"
                  : "text-gray-300 hover:bg-[#302C50] hover:text-white"
              }`
            }
          >
            <span>{item.icon}</span>
            <span className="font-medium">{item.name}</span>
          </NavLink>
        ))}

      </nav>

      {/* Logout Button */}
      <div className="border-t border-gray-700 pt-5 mt-6">

        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:bg-red-500 hover:text-white transition-all"
        >
          <span>🚪</span>
          <span className="font-medium">Logout</span>
        </button>

      </div>

    </div>
  );
}

export default AdminSidebar;
