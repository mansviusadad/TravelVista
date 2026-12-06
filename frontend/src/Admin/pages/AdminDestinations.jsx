
import React, { useState, useEffect } from "react";
import AdminLayout from "../layout/AdminLayout";
import API_URL from "../../config/api";
import {
  Plus,
  Search,
  MapPin,
  Pencil,
  Trash2,
  X,
} from "lucide-react";

function AdminDestinations() {
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [editId, setEditId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    location: "",
    description: "",
    image: "",
    price: "",
  });

  // Fetch Destinations
  const fetchDestinations = async () => {
    try {
      const response = await fetch(`${API_URL}/api/destinations`);

      if (!response.ok) {
        throw new Error("Failed to fetch destinations");
      }

      const data = await response.json();
      setDestinations(data);
    } catch (error) {
      console.log("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDestinations();
  }, []);

  // Input Change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Open Add Form
  const handleAdd = () => {
    setEditId(null);
    setFormData({
      name: "",
      location: "",
      description: "",
      image: "",
      price: "",
    });
    setShowForm(true);
  };

  // Open Edit Form
  const handleEdit = (destination) => {
    setEditId(destination._id);

    setFormData({
      name: destination.name || "",
      location: destination.location || "",
      description: destination.description || "",
      image: destination.image || "",
      price: destination.price ?? "",
    });

    setShowForm(true);
  };

  // Add / Update Destination
  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = sessionStorage.getItem("adminToken");

    if (!token) {
      alert("Admin Login Required!");
      return;
    }

    setSaving(true);

    try {
      const url = editId
        ? `${API_URL}/api/destinations/${editId}`
        : `${API_URL}/api/destinations`;

      const response = await fetch(url, {
        method: editId ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...formData,
          price: Number(formData.price),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to save destination");
      }

      alert(
        editId
          ? "Destination Updated Successfully!"
          : "Destination Added Successfully!"
      );

      setFormData({
        name: "",
        location: "",
        description: "",
        image: "",
        price: "",
      });

      setEditId(null);
      setShowForm(false);
      fetchDestinations();
    } catch (error) {
      console.log("Error:", error);
      alert(error.message || "Something went wrong!");
    } finally {
      setSaving(false);
    }
  };

  // Delete Destination
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this destination?"
    );

    if (!confirmDelete) return;

    const token = sessionStorage.getItem("adminToken");

    if (!token) {
      alert("Admin Login Required!");
      return;
    }

    try {
      const response = await fetch(
        `${API_URL}/api/destinations/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to delete destination");
      }

      alert("Destination Deleted Successfully!");
      fetchDestinations();
    } catch (error) {
      console.log("Error:", error);
      alert(error.message || "Something went wrong!");
    }
  };

  // Close Form
  const handleClose = () => {
    setShowForm(false);
    setEditId(null);
    setFormData({
      name: "",
      location: "",
      description: "",
      image: "",
      price: "",
    });
  };

  // Search Destinations
  const filteredDestinations = destinations.filter((destination) =>
    `${destination.name} ${destination.location}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <AdminLayout>
      <div className="min-h-screen bg-[#F3EFFB] rounded-2xl p-4 md:p-6">

        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-[#29205B]">
              Manage Destinations
            </h1>
            <p className="text-gray-500 mt-2">
              Add, edit and manage your travel destinations.
            </p>
          </div>

          <button
            onClick={handleAdd}
            className="flex items-center justify-center gap-2 bg-[#FF6900] hover:bg-[#E85D00] text-white px-5 py-3 rounded-xl font-semibold transition"
          >
            <Plus size={20} />
            Add Destination
          </button>
        </div>

        {/* Add / Edit Form */}
        {showForm && (
          <div className="bg-white rounded-2xl p-6 shadow-md mb-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-[#29205B]">
                {editId ? "Edit Destination" : "Add New Destination"}
              </h2>

              <button
                type="button"
                onClick={handleClose}
                className="text-gray-500 hover:text-red-500"
              >
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Destination Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter destination name"
                    required
                    className="w-full border border-purple-200 rounded-xl p-3 outline-none focus:ring-2 focus:ring-purple-300"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Location
                  </label>
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="Enter location"
                    required
                    className="w-full border border-purple-200 rounded-xl p-3 outline-none focus:ring-2 focus:ring-purple-300"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Price (₹)
                  </label>
                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    placeholder="Enter price"
                    min="1"
                    required
                    className="w-full border border-purple-200 rounded-xl p-3 outline-none focus:ring-2 focus:ring-purple-300"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Description
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Enter destination description"
                    rows="3"
                    required
                    className="w-full border border-purple-200 rounded-xl p-3 outline-none focus:ring-2 focus:ring-purple-300"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Image URL
                  </label>
                  <input
                    type="url"
                    name="image"
                    value={formData.image}
                    onChange={handleChange}
                    placeholder="Paste destination image URL"
                    required
                    className="w-full border border-purple-200 rounded-xl p-3 outline-none focus:ring-2 focus:ring-purple-300"
                  />
                </div>

              </div>

              <div className="flex justify-end gap-3 mt-6">
                <button
                  type="button"
                  onClick={handleClose}
                  className="px-5 py-3 rounded-xl bg-gray-100 text-gray-700 hover:bg-gray-200"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="px-6 py-3 rounded-xl bg-[#29205B] text-white hover:bg-[#40347A] disabled:opacity-60"
                >
                  {saving
                    ? "Saving..."
                    : editId
                    ? "Update Destination"
                    : "Save Destination"}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Search */}
        <div className="bg-white rounded-2xl p-4 shadow-sm mb-6">
          <div className="flex items-center gap-3 bg-[#F3EFFB] rounded-xl px-4 py-3">
            <Search className="text-gray-500" size={20} />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search destinations..."
              className="bg-transparent outline-none w-full text-gray-700"
            />
          </div>
        </div>

        {/* Destination Cards */}
        {loading ? (
          <p className="text-center text-[#29205B] py-10">
            Loading destinations...
          </p>
        ) : filteredDestinations.length === 0 ? (
          <p className="text-center text-gray-500 py-10">
            No destinations found.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredDestinations.map((destination) => (
              <div
                key={destination._id || destination.id}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition"
              >
                <img
                  src={destination.image}
                  alt={destination.name}
                  className="w-full h-48 object-cover"
                />

                <div className="p-5">
                  <h2 className="text-xl font-bold text-[#29205B]">
                    {destination.name}
                  </h2>

                  <p className="flex items-center gap-2 text-sm text-gray-500 mt-2">
                    <MapPin size={16} className="text-orange-500" />
                    {destination.location}
                  </p>

                  <p className="text-orange-600 font-bold mt-3">
                    ₹{destination.price ?? 0}
                  </p>

                  <p className="text-gray-600 text-sm mt-3">
                    {destination.description}
                  </p>

                  <div className="flex gap-3 mt-5">
                    <button
                      onClick={() => handleEdit(destination)}
                      className="flex-1 flex items-center justify-center gap-2 bg-[#E5D8FA] text-[#4C287E] py-2 rounded-lg hover:bg-[#D5C3F2] transition"
                    >
                      <Pencil size={17} />
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(destination._id)}
                      className="flex-1 flex items-center justify-center gap-2 bg-[#FFE0E0] text-[#B42323] py-2 rounded-lg hover:bg-[#FFCACA] transition"
                    >
                      <Trash2 size={17} />
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </AdminLayout>
  );
}

export default AdminDestinations;
