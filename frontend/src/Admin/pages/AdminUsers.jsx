
import React, { useState, useEffect } from "react";
import AdminLayout from "../layout/AdminLayout";
import { Search, Users, Mail, CalendarDays } from "lucide-react";
import API_URL from "../../config/api";

function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  // Fetch All Users
  const fetchUsers = async () => {
    try {
      const response = await fetch(`${API_URL}/api/users`);

      if (!response.ok) {
        throw new Error("Failed to fetch users");
      }

      const data = await response.json();
      setUsers(data);
    } catch (error) {
      console.log("Users Error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Search Users
  const filteredUsers = users.filter((user) =>
    `${user.name} ${user.email}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <AdminLayout>
      <div className="w-full max-w-full min-h-screen overflow-x-hidden bg-[#F3EFFB] rounded-2xl p-3 sm:p-4 md:p-6">

        {/* Header */}
        <div className="mb-6 md:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-[#29205B]">
            Manage Users
          </h1>

          <p className="text-gray-500 mt-2 text-sm sm:text-base">
            View all registered users.
          </p>
        </div>

        {/* Total Users */}
        <div className="bg-gradient-to-r from-[#E5D8FA] to-[#CDB8F0] rounded-2xl p-4 sm:p-5 mb-6">
          <p className="text-[#514078] font-medium">
            Total Users
          </p>

          <h2 className="text-3xl font-bold text-[#29205B] mt-2">
            {users.length}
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
              placeholder="Search user by name or email..."
              className="bg-transparent outline-none w-full min-w-0 text-sm sm:text-base text-gray-700"
            />

          </div>
        </div>

        {/* Users List */}
        {loading ? (

          <p className="text-center text-[#29205B] py-10">
            Loading users...
          </p>

        ) : filteredUsers.length === 0 ? (

          <p className="text-center text-gray-500 py-10">
            No users found.
          </p>

        ) : (

          <>

            {/* DESKTOP TABLE */}
            <div className="hidden md:block w-full bg-white rounded-2xl shadow-sm overflow-hidden">

              <table className="w-full text-left table-fixed">

                <thead className="bg-[#E5D8FA] text-[#29205B]">
                  <tr>
                    <th className="p-4 w-[8%]">No.</th>
                    <th className="p-4 w-[25%]">User Name</th>
                    <th className="p-4 w-[37%]">Email Address</th>
                    <th className="p-4 w-[30%]">Registered Date</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredUsers.map((user, index) => (

                    <tr
                      key={user._id}
                      className="border-b border-gray-100 hover:bg-[#F9F6FF] transition"
                    >

                      <td className="p-4 text-gray-600">
                        {index + 1}
                      </td>

                      <td className="p-4">
                        <div className="flex items-center gap-3 min-w-0">

                          <div className="w-10 h-10 shrink-0 rounded-full bg-[#E5D8FA] text-[#514078] flex items-center justify-center font-bold">
                            {user.name?.charAt(0).toUpperCase()}
                          </div>

                          <span className="font-semibold text-[#29205B] truncate">
                            {user.name}
                          </span>

                        </div>
                      </td>

                      <td className="p-4 text-gray-600 break-all">
                        {user.email}
                      </td>

                      <td className="p-4 text-gray-600">
                        {user.createdAt
                          ? new Date(user.createdAt).toLocaleDateString("en-IN")
                          : "Not Available"}
                      </td>

                    </tr>

                  ))}
                </tbody>

              </table>

            </div>

            {/* MOBILE USER CARDS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:hidden">

              {filteredUsers.map((user, index) => (

                <div
                  key={user._id}
                  className="bg-white rounded-2xl p-4 shadow-sm min-w-0"
                >

                  {/* User Name */}
                  <div className="flex items-center gap-3 mb-4 min-w-0">

                    <div className="w-12 h-12 shrink-0 rounded-full bg-[#E5D8FA] text-[#514078] flex items-center justify-center font-bold text-lg">
                      {user.name?.charAt(0).toUpperCase()}
                    </div>

                    <div className="min-w-0">
                      <p className="text-xs text-gray-400">
                        User {index + 1}
                      </p>

                      <h2 className="font-bold text-[#29205B] break-words">
                        {user.name}
                      </h2>
                    </div>

                  </div>

                  <div className="border-t border-gray-100 my-3" />

                  {/* Email */}
                  <div className="flex items-start gap-3 mb-3">

                    <Mail
                      size={18}
                      className="text-[#E88A38] shrink-0 mt-1"
                    />

                    <p className="text-sm text-gray-600 break-all min-w-0">
                      {user.email}
                    </p>

                  </div>

                  {/* Registered Date */}
                  <div className="flex items-center gap-3">

                    <CalendarDays
                      size={18}
                      className="text-[#E88A38] shrink-0"
                    />

                    <p className="text-sm text-gray-600">
                      {user.createdAt
                        ? new Date(user.createdAt).toLocaleDateString("en-IN")
                        : "Not Available"}
                    </p>

                  </div>

                </div>

              ))}

            </div>

          </>

        )}

      </div>
    </AdminLayout>
  );
}

export default AdminUsers;
