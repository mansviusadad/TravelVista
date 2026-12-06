
import React, { useState, useEffect } from "react";
import AdminLayout from "../layout/AdminLayout";
import { Search, CalendarDays, Users, MapPin, Package } from "lucide-react";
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

  // Get Booking Name
  const getBookingName = (booking) => {
    return (
      booking.package?.name ||
      booking.destination?.name ||
      "Name Not Available"
    );
  };

  // Search Bookings
  const filteredBookings = bookings.filter((booking) => {
    const bookingName = getBookingName(booking);

    return `${booking.customerName || ""} ${booking.email || ""} ${bookingName}`
      .toLowerCase()
      .includes(search.toLowerCase());
  });

  return (
    <AdminLayout>

      <div className="w-full max-w-full min-h-screen overflow-x-hidden bg-[#F3EFFB] rounded-2xl p-3 sm:p-4 md:p-6">

        {/* Header */}
        <div className="mb-6 md:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-[#29205B]">
            Manage Bookings
          </h1>

          <p className="text-gray-500 mt-2 text-sm sm:text-base">
            View and manage all customer bookings.
          </p>
        </div>

        {/* Total Bookings */}
        <div className="bg-gradient-to-r from-[#E5D8FA] to-[#CDB8F0] rounded-2xl p-4 sm:p-5 mb-6">
          <p className="text-[#514078] font-medium">
            Total Bookings
          </p>

          <h2 className="text-3xl font-bold text-[#29205B] mt-2">
            {bookings.length}
          </h2>
        </div>

        {/* Search */}
        <div className="bg-white rounded-2xl p-3 sm:p-4 shadow-sm mb-6">
          <div className="flex items-center gap-3 bg-[#F3EFFB] rounded-xl px-3 sm:px-4 py-3">

            <Search className="text-gray-500 shrink-0" size={20} />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search customer, package or destination..."
              className="bg-transparent outline-none w-full min-w-0 text-sm sm:text-base text-gray-700"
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

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 sm:gap-6">

            {filteredBookings.map((booking) => {

              const isPackage = Boolean(booking.package);
              const bookingName = getBookingName(booking);

              return (

                <div
                  key={booking._id}
                  className="w-full min-w-0 bg-white rounded-2xl p-4 sm:p-5 shadow-sm hover:shadow-lg transition"
                >

                  {/* Customer Details + Status */}
                  <div className="flex flex-wrap justify-between items-start gap-3">

                    <div className="min-w-0 flex-1">

                      <h2 className="text-lg sm:text-xl font-bold text-[#29205B] break-words">
                        {booking.customerName}
                      </h2>

                      <p className="text-sm text-gray-500 mt-1 break-all">
                        {booking.email}
                      </p>

                    </div>

                    {/* Booking Status */}
                    <div className="shrink-0 max-w-full">

                      <select
                        value={booking.status || "Pending"}
                        onChange={(e) =>
                          handleStatusChange(booking._id, e.target.value)
                        }
                        className={`px-3 py-2 rounded-lg text-sm font-semibold border outline-none cursor-pointer ${
                          booking.status === "Pending"
                            ? "bg-yellow-100 text-yellow-700 border-yellow-300"
                            : booking.status === "Confirmed"
                            ? "bg-green-100 text-green-700 border-green-300"
                            : "bg-red-100 text-red-700 border-red-300"
                        }`}
                      >
                        <option value="Pending">Pending</option>
                        <option value="Confirmed">Confirmed</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>

                    </div>

                  </div>

                  <div className="border-t border-gray-100 my-4" />

                  {/* Package / Destination Name */}
                  <p className="flex items-start gap-2 text-gray-600 mb-3 text-sm sm:text-base">

                    {isPackage ? (
                      <Package
                        size={17}
                        className="text-orange-500 shrink-0 mt-1"
                      />
                    ) : (
                      <MapPin
                        size={17}
                        className="text-orange-500 shrink-0 mt-1"
                      />
                    )}

                    <span className="break-words min-w-0">
                      {bookingName}
                    </span>

                  </p>

                  {/* Travel Date */}
                  <p className="flex items-center gap-2 text-gray-600 mb-3 text-sm sm:text-base">

                    <CalendarDays
                      size={17}
                      className="text-orange-500 shrink-0"
                    />

                    <span>
                      {booking.travelDate
                        ? new Date(booking.travelDate).toLocaleDateString("en-IN")
                        : "Date not available"}
                    </span>

                  </p>

                  {/* Persons */}
                  <p className="flex items-center gap-2 text-gray-600 mb-3 text-sm sm:text-base">

                    <Users
                      size={17}
                      className="text-orange-500 shrink-0"
                    />

                    <span>
                      {booking.persons} Persons
                    </span>

                  </p>

                  {/* Total Price */}
                  <div className="flex flex-wrap justify-between items-center gap-2 bg-[#F3EFFB] rounded-xl p-3 sm:p-4 mt-4">

                    <span className="text-gray-600 font-medium text-sm sm:text-base">
                      Total Price
                    </span>

                    <span className="text-[#E85D00] text-lg sm:text-xl font-bold">
                      ₹{Number(booking.totalPrice).toLocaleString("en-IN")}
                    </span>

                  </div>

                </div>

              );

            })}

          </div>

        )}

      </div>

    </AdminLayout>
  );
}

export default AdminBookings;
