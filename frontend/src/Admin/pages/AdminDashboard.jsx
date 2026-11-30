
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AdminLayout from "../layout/AdminLayout";
import {
  Users,
  Ticket,
  MapPin,
  BriefcaseBusiness,
  Star,
  Mail,
  Plus,
  CalendarCheck,
  ArrowUpRight,
} from "lucide-react";

function AdminDashboard() {
  const navigate = useNavigate();

  const [counts, setCounts] = useState({
    users: 0,
    bookings: 0,
    destinations: 0,
    packages: 0,
    reviews: 0,
    contacts: 0,
  });

  useEffect(() => {
    const fetchCounts = async () => {
      try {
        const token = localStorage.getItem("adminToken");

        // Check Admin Login
        if (!token) {
          navigate("/admin/login", { replace: true });
          return;
        }

        const urls = [
          "http://localhost:5000/api/users",
          "http://localhost:5000/api/bookings",
          "http://localhost:5000/api/destinations",
          "http://localhost:5000/api/packages",
          "http://localhost:5000/api/reviews",
          "http://localhost:5000/api/contacts",
        ];

        const responses = await Promise.all(
          urls.map((url) =>
            fetch(url, {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            })
          )
        );

        // Check whether token is valid
        if (responses.some((response) => response.status === 401 || response.status === 403)) {
          localStorage.removeItem("adminToken");
          navigate("/admin/login", { replace: true });
          return;
        }

        const data = await Promise.all(
          responses.map(async (response) => {
            if (!response.ok) {
              throw new Error("Failed to fetch dashboard data");
            }
            return response.json();
          })
        );

        setCounts({
          users: Array.isArray(data[0]) ? data[0].length : 0,
          bookings: Array.isArray(data[1]) ? data[1].length : 0,
          destinations: Array.isArray(data[2]) ? data[2].length : 0,
          packages: Array.isArray(data[3]) ? data[3].length : 0,
          reviews: Array.isArray(data[4]) ? data[4].length : 0,
          contacts: Array.isArray(data[5]) ? data[5].length : 0,
        });

      } catch (error) {
        console.error("Dashboard Error:", error);
      }
    };

    fetchCounts();
  }, [navigate]);

  const summaryCards = [
    {
      title: "Total Users",
      count: counts.users,
      icon: <Users size={30} />,
      bg: "from-[#E5D8FA] to-[#CDB8F0]",
      text: "text-[#35175F]",
      iconBg: "bg-white/70 text-[#6235A0]",
    },
    {
      title: "Total Bookings",
      count: counts.bookings,
      icon: <Ticket size={30} />,
      bg: "from-[#D5F3E4] to-[#B5E5CD]",
      text: "text-[#174F38]",
      iconBg: "bg-[#E5F8EE] text-[#27845B]",
    },
    {
      title: "Destinations",
      count: counts.destinations,
      icon: <MapPin size={30} />,
      bg: "from-[#D5EBFF] to-[#B5D9F5]",
      text: "text-[#16446D]",
      iconBg: "bg-white/70 text-[#2877B5]",
    },
    {
      title: "Total Packages",
      count: counts.packages,
      icon: <BriefcaseBusiness size={30} />,
      bg: "from-[#F6DDF0] to-[#EBC5E1]",
      text: "text-[#71345F]",
      iconBg: "bg-white/70 text-[#873F75]",
    },
    {
      title: "Total Reviews",
      count: counts.reviews,
      icon: <Star size={30} />,
      bg: "from-[#FFF0CC] to-[#FFE0A3]",
      text: "text-[#80520D]",
      iconBg: "bg-white/70 text-[#B7791F]",
    },
    {
      title: "Contact Messages",
      count: counts.contacts,
      icon: <Mail size={30} />,
      bg: "from-[#D5F1F0] to-[#B6E2DF]",
      text: "text-[#205D5A]",
      iconBg: "bg-white/70 text-[#26736F]",
    },
  ];

  return (
    <AdminLayout>
      <div className="min-h-screen bg-[#F3EFFB] rounded-2xl p-4 md:p-6 space-y-8">

        <div className="bg-gradient-to-r from-[#29205B] to-[#171333] rounded-3xl p-8 text-white shadow-lg">
          <p className="text-purple-200 text-sm mb-2">
            Welcome Back, Admin 👋
          </p>
          <h1 className="text-3xl md:text-4xl font-bold">
            TravelVista Dashboard
          </h1>
          <p className="text-purple-200 mt-3">
            Manage your travel website from one place.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
          {summaryCards.map((card) => (
            <div
              key={card.title}
              className={`bg-gradient-to-br ${card.bg} rounded-2xl p-6 shadow-sm hover:-translate-y-1 hover:shadow-md transition`}
            >
              <div className="flex justify-between items-center">
                <div>
                  <p className={`${card.text} font-medium`}>
                    {card.title}
                  </p>
                  <h2 className={`text-3xl font-bold ${card.text} mt-3`}>
                    {card.count}
                  </h2>
                  <p className={`${card.text} text-sm mt-3 opacity-80`}>
                    Total records
                  </p>
                </div>

                <div className={`p-4 rounded-xl ${card.iconBg}`}>
                  {card.icon}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div>
          <div className="mb-5">
            <h2 className="text-2xl font-bold text-[#35205C]">
              Quick Actions
            </h2>
            <p className="text-[#80738F] text-sm mt-1">
              Manage your travel website easily
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

            {/* Add Destination */}
            <a
              href="/admin/destinations"
              className="bg-gradient-to-br from-[#F6DDF0] to-[#EBC5E1] border border-[#EBC5E1] rounded-2xl p-5 shadow-sm hover:shadow-lg hover:-translate-y-1 transition duration-300"
            >
              <div className="flex justify-between items-center">
                <div className="w-12 h-12 bg-[#EBC5E1] text-[#873F75] rounded-xl flex items-center justify-center">
                  <Plus size={24} />
                </div>
                <ArrowUpRight className="text-[#873F75]" size={21} />
              </div>
              <h3 className="text-lg font-bold text-[#71345F] mt-5">
                Add Destination
              </h3>
              <p className="text-[#895C7D] text-sm mt-2">
                Add new travel destinations.
              </p>
            </a>

            {/* Manage Packages */}
            <a
              href="/admin/packages"
              className="bg-gradient-to-br from-[#D5F3E4] to-[#B5E5CD] border border-[#B5E5CD] rounded-2xl p-5 shadow-sm hover:shadow-lg hover:-translate-y-1 transition duration-300"
            >
              <div className="flex justify-between items-center">
                <div className="w-12 h-12 bg-[#B5E5CD] text-[#246B4D] rounded-xl flex items-center justify-center">
                  <BriefcaseBusiness size={24} />
                </div>
                <ArrowUpRight className="text-[#246B4D]" size={21} />
              </div>
              <h3 className="text-lg font-bold text-[#246B4D] mt-5">
                Manage Packages
              </h3>
              <p className="text-[#527F69] text-sm mt-2">
                Create and manage travel packages.
              </p>
            </a>

            {/* View Bookings */}
            <a
              href="/admin/bookings"
              className="bg-gradient-to-br from-[#D5F1F0] to-[#B6E2DF] border border-[#B6E2DF] rounded-2xl p-5 shadow-sm hover:shadow-lg hover:-translate-y-1 transition duration-300"
            >
              <div className="flex justify-between items-center">
                <div className="w-12 h-12 bg-[#B6E2DF] text-[#26736F] rounded-xl flex items-center justify-center">
                  <CalendarCheck size={24} />
                </div>
                <ArrowUpRight className="text-[#26736F]" size={21} />
              </div>
              <h3 className="text-lg font-bold text-[#205D5A] mt-5">
                View Bookings
              </h3>
              <p className="text-[#527F7C] text-sm mt-2">
                Check customer bookings.
              </p>
            </a>

          </div>
        </div>

      </div>
    </AdminLayout>
  );
}

export default AdminDashboard;
