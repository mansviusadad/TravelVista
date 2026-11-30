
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
      <div className="min-h-screen bg-[#F3EFFB] rounded-2xl p-4 md:p-6">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#29205B]">
            Manage Users
          </h1>
          <p className="text-gray-500 mt-2">
            View all registered users.
          </p>
        </div>

        {/* Total Users */}
        <div className="bg-gradient-to-r from-[#E5D8FA] to-[#CDB8F0] rounded-2xl p-5 mb-6">
          <p className="text-[#514078] font-medium">Total Users</p>
          <h2 className="text-3xl font-bold text-[#29205B] mt-2">
            {users.length}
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
              placeholder="Search user by name or email..."
              className="bg-transparent outline-none w-full text-gray-700"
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
          <div className="bg-white rounded-2xl shadow-sm overflow-x-auto">
            <table className="w-full text-left min-w-[550px]">
              <thead className="bg-[#E5D8FA] text-[#29205B]">
                <tr>
                  <th className="p-4">No.</th>
                  <th className="p-4">User Name</th>
                  <th className="p-4">Email Address</th>
                  <th className="p-4">Registered Date</th>
                </tr>
              </thead>

              <tbody>
                {filteredUsers.map((user, index) => (
                  <tr
                    key={user._id}
                    className="border-b border-gray-100 hover:bg-[#F9F6FF] transition"
                  >
                    <td className="p-4 text-gray-600">{index + 1}</td>

                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-[#E5D8FA] text-[#514078] flex items-center justify-center font-bold">
                          {user.name?.charAt(0).toUpperCase()}
                        </div>
                        <span className="font-semibold text-[#29205B]">
                          {user.name}
                        </span>
                      </div>
                    </td>

                    <td className="p-4 text-gray-600">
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
        )}

      </div>
    </AdminLayout>
  );
}

export default AdminUsers;
