
import React, { useState, useEffect } from "react";
import AdminLayout from "../layout/AdminLayout";
import API_URL from "../../config/api";
import {
  Plus,
  Search,
  MapPin,
  Clock,
  Pencil,
  Trash2,
  X,
} from "lucide-react";

const PACKAGES_API = `${API_URL}/api/packages`;

function AdminPackages() {
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [packages, setPackages] = useState([]);
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    name: "",
    destination: "",
    duration: "",
    description: "",
    image: "",
    price: "",
  });

  // Get Packages from MongoDB
  const fetchPackages = async () => {
    try {
      setLoading(true);

      const response = await fetch(PACKAGES_API);

      if (!response.ok) {
        throw new Error("Unable to fetch packages");
      }

      const data = await response.json();
      setPackages(data);
    } catch (error) {
      console.error("Package Fetch Error:", error);
      alert("Packages load thata nathi. Backend check karo.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPackages();
  }, []);

  // Input Change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Reset Form
  const resetForm = () => {
    setFormData({
      name: "",
      destination: "",
      duration: "",
      description: "",
      image: "",
      price: "",
    });

    setEditId(null);
    setShowForm(false);
  };

  // Add and Update Package
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const packageData = {
        ...formData,
        price: Number(formData.price),
      };

      const url = editId
        ? `${PACKAGES_API}/${editId}`
        : PACKAGES_API;

      const method = editId ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(packageData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Package save failed");
      }

      alert(
        editId
          ? "Package Updated Successfully!"
          : "Package Added Successfully!"
      );

      resetForm();
      fetchPackages();

    } catch (error) {
      console.error("Package Save Error:", error);
      alert(error.message);
    }
  };

  // Edit Package
  const handleEdit = (item) => {
    setFormData({
      name: item.name,
      destination: item.destination,
      duration: item.duration,
      description: item.description,
      image: item.image,
      price: item.price,
    });

    setEditId(item._id);
    setShowForm(true);
  };

  // Delete Package
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this package?"
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(`${PACKAGES_API}/${id}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Delete failed");
      }

      alert("Package Deleted Successfully!");
      fetchPackages();

    } catch (error) {
      console.error("Package Delete Error:", error);
      alert(error.message);
    }
  };

  // Search Packages
  const filteredPackages = packages.filter((item) =>
    `${item.name} ${item.destination}`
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
              Manage Packages
            </h1>
            <p className="text-gray-500 mt-2">
              Add and manage your travel packages.
            </p>
          </div>

          <button
            onClick={() => {
              resetForm();
              setShowForm(true);
            }}
            className="flex items-center justify-center gap-2 bg-[#FF6900] hover:bg-[#E85D00] text-white px-5 py-3 rounded-xl font-semibold transition"
          >
            <Plus size={20} />
            Add Package
          </button>
        </div>

        {/* Add / Edit Form */}
        {showForm && (
          <div className="bg-white rounded-2xl p-6 shadow-md mb-8">

            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-[#29205B]">
                {editId ? "Edit Package" : "Add New Package"}
              </h2>

              <button
                onClick={resetForm}
                className="text-gray-500 hover:text-red-500"
              >
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Package Name"
                  required
                  className="w-full border border-purple-200 rounded-xl p-3 outline-none"
                />

                <input
                  type="text"
                  name="destination"
                  value={formData.destination}
                  onChange={handleChange}
                  placeholder="Destination"
                  required
                  className="w-full border border-purple-200 rounded-xl p-3 outline-none"
                />

                <input
                  type="text"
                  name="duration"
                  value={formData.duration}
                  onChange={handleChange}
                  placeholder="Duration (e.g. 5 Days / 4 Nights)"
                  required
                  className="w-full border border-purple-200 rounded-xl p-3 outline-none"
                />

                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  placeholder="Price (₹)"
                  min="1"
                  required
                  className="w-full border border-purple-200 rounded-xl p-3 outline-none"
                />

                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Package Description"
                  rows="3"
                  required
                  className="md:col-span-2 w-full border border-purple-200 rounded-xl p-3 outline-none"
                />

                <input
                  type="url"
                  name="image"
                  value={formData.image}
                  onChange={handleChange}
                  placeholder="Package Image URL"
                  required
                  className="md:col-span-2 w-full border border-purple-200 rounded-xl p-3 outline-none"
                />

              </div>

              <div className="flex justify-end gap-3 mt-6">
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-6 py-3 rounded-xl bg-gray-200 text-gray-700"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-[#29205B] text-white hover:bg-[#40347A]"
                >
                  {editId ? "Update Package" : "Save Package"}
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
              placeholder="Search packages..."
              className="bg-transparent outline-none w-full text-gray-700"
            />
          </div>
        </div>

        {/* Package Cards */}
        {loading ? (
          <p className="text-center text-gray-500 py-10">
            Loading Packages...
          </p>
        ) : filteredPackages.length === 0 ? (
          <p className="text-center text-gray-500 py-10">
            No packages found.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredPackages.map((item) => (
              <div
                key={item._id}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-48 object-cover"
                />

                <div className="p-5">
                  <h2 className="text-xl font-bold text-[#29205B]">
                    {item.name}
                  </h2>

                  <p className="flex items-center gap-2 text-sm text-gray-500 mt-2">
                    <MapPin size={16} className="text-orange-500" />
                    {item.destination}
                  </p>

                  <p className="flex items-center gap-2 text-sm text-gray-500 mt-2">
                    <Clock size={16} className="text-orange-500" />
                    {item.duration}
                  </p>

                  <p className="text-orange-600 font-bold text-lg mt-3">
                    ₹{Number(item.price).toLocaleString("en-IN")}
                  </p>

                  <p className="text-gray-600 text-sm mt-3">
                    {item.description}
                  </p>

                  <div className="flex gap-3 mt-5">
                    <button
                      onClick={() => handleEdit(item)}
                      className="flex-1 flex items-center justify-center gap-2 bg-[#E5D8FA] text-[#4C287E] py-2 rounded-lg hover:bg-[#D5C3F2]"
                    >
                      <Pencil size={17} />
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(item._id)}
                      className="flex-1 flex items-center justify-center gap-2 bg-[#FFE0E0] text-[#B42323] py-2 rounded-lg hover:bg-[#FFCACA]"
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

export default AdminPackages;
