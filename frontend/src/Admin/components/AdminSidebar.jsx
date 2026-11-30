
import React from "react";
import { NavLink } from "react-router-dom";

function AdminSidebar() {
  const menuItems = [
    { name: "Dashboard", path: "/admin/dashboard", icon: "🏠" },
    { name: "Destinations", path: "/admin/destinations", icon: "🌍" },
    { name: "Packages", path: "/admin/packages", icon: "🧳" },
    { name: "Bookings", path: "/admin/bookings", icon: "📅" },
    { name: "Users", path: "/admin/users", icon: "👥" },
    { name: "Reviews", path: "/admin/reviews", icon: "⭐" },
   { name: "Contact Messages", path: "/admin/contacts", icon: "✉️" }
  ];

  return (
    <div className="w-64 min-h-screen bg-[#17152F] text-white p-5">
      <h2 className="text-2xl font-bold text-center mb-2">
        Travel<span className="text-orange-400">Vista</span>
      </h2>

      <p className="text-center text-gray-400 text-sm mb-10">
        Admin Panel
      </p>

      <nav className="space-y-3">
        {menuItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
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
    </div>
  );
}

export default AdminSidebar;
