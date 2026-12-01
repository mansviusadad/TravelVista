
import React, { useState, useEffect } from "react";
import AdminLayout from "../layout/AdminLayout";
import { Search, CalendarDays, Users, MapPin } from "lucide-react";
import API_URL from "../../config/api";

function AdminBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  // Fetch All Bookings
  const fetchBookings = async () => {
    try {
      const token = sessionStorage.getItem("adminToken");

      if (!token) {
        throw new Error("Admin Login Required! Please Login Again.");
      }

      const response = await fetch(`${API_URL}/api/bookings`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch bookings");
      }

      if (!Array.isArray(data)) {
        throw new Error("Invalid booking data received from server");
      }

      setBookings(data);

    } catch (error) {
      console.log("Booking Error:", error);
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  // Update Booking Status
  const handleStatusChange = async (id, status) => {
    try {
      const token = sessionStorage.getItem("adminToken");

      if (!token) {
        throw new Error("Admin Login Required!");
      }

      const response = await fetch(
        `${API_URL}/api/bookings/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ status }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Status update failed");
      }

      alert("Booking Status Updated Successfully!");
      fetchBookings();

    } catch (error) {
      console.log("Status Update Error:", error);
      alert(error.message);
    }
  };

  // Search Bookings
  const filteredBookings = bookings.filter((booking) =>
    `${booking.customerName} ${booking.email} ${booking.destination?.name || ""}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <AdminLayout>
      <div className="min-h-screen bg-[#F3EFFB] rounded-2xl p-4 md:p-6">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#29205B]">
            Manage Bookings
          </h1>
          <p className="text-gray-500 mt-2">
            View and manage all customer bookings.
          </p>
        </div>

        {/* Total Bookings */}
        <div className="bg-gradient-to-r from-[#E5D8FA] to-[#CDB8F0] rounded-2xl p-5 mb-6">
          <p className="text-[#514078] font-medium">Total Bookings</p>
          <h2 className="text-3xl font-bold text-[#29205B] mt-2">
            {bookings.length}
          </h2>
        </div>

        {/* Search */}
        <div className="bg-white rounded-2xl p-4 shadow-sm mb-6">
          <div className="flex items-center gap-3 bg-[#F3EFFB] rounded-xl px-4 py-3">
            <Search className="text-gray-500" size={20} />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search customer or destination..."
              className="bg-transparent outline-none w-full text-gray-700"
            />
          </div>
        </div>

        {/* Booking List */}
        {loading ? (
          <p className="text-center text-[#29205B] py-10">
            Loading bookings...
          </p>
        ) : filteredBookings.length === 0 ? (
          <p className="text-center text-gray-500 py-10">
            No bookings found.
          </p>
        ) : (
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            {filteredBookings.map((booking) => (
              <div
                key={booking._id}
                className="bg-white rounded-2xl p-5 shadow-sm hover:shadow-lg transition"
              >
                <div className="flex justify-between items-start gap-3">
                  <div>
                    <h2 className="text-xl font-bold text-[#29205B]">
                      {booking.customerName}
                    </h2>
                    <p className="text-sm text-gray-500 mt-1">
                      {booking.email}
                    </p>
                  </div>

                  {/* Booking Status */}
                  <select
                    value={booking.status || "Pending"}
                    onChange={(e) =>
                      handleStatusChange(booking._id, e.target.value)
                    }
                    className="bg-[#FFF0D8] text-[#A45A00] px-3 py-2 rounded-lg text-sm font-semibold outline-none cursor-pointer"
                  >
                    <option value="Pending">Pending</option>
                    <option value="Confirmed">Confirmed</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </div>

                <div className="border-t border-gray-100 my-4" />

                <p className="flex items-center gap-2 text-gray-600 mb-3">
                  <MapPin size={17} className="text-orange-500" />
                  {booking.destination?.name || "Destination"}
                </p>

                <p className="flex items-center gap-2 text-gray-600 mb-3">
                  <CalendarDays size={17} className="text-orange-500" />
                  {booking.travelDate
                    ? new Date(booking.travelDate).toLocaleDateString("en-IN")
                    : "Date not available"}
                </p>

                <p className="flex items-center gap-2 text-gray-600 mb-3">
                  <Users size={17} className="text-orange-500" />
                  {booking.persons} Persons
                </p>

                <div className="flex justify-between items-center bg-[#F3EFFB] rounded-xl p-4 mt-4">
                  <span className="text-gray-600 font-medium">
                    Total Price
                  </span>
                  <span className="text-[#E85D00] text-xl font-bold">
                    ₹{Number(booking.totalPrice).toLocaleString("en-IN")}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </AdminLayout>
  );
}

export default AdminBookings;
