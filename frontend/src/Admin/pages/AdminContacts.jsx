
import { useEffect, useState } from "react";
import AdminLayout from "../layout/AdminLayout";
import API_URL from "../../config/api";

function AdminContacts() {

    const [contacts, setContacts] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchContacts = async () => {
        try {
            const response = await fetch(`${API_URL}/api/contacts`);
            const data = await response.json();

            if (response.ok) {
                setContacts(data);
            }
        } catch (error) {
            console.log("Contact Fetch Error:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchContacts();
    }, []);

    const deleteContact = async (id) => {
        if (!window.confirm("Are you sure you want to delete this message?")) {
            return;
        }

        try {
            const response = await fetch(
                `${API_URL}/api/contacts/${id}`,
                { method: "DELETE" }
            );

            if (response.ok) {
                setContacts((prev) =>
                    prev.filter((contact) => contact._id !== id)
                );
                alert("Message Deleted Successfully!");
            }
        } catch (error) {
            console.log("Delete Error:", error);
        }
    };

    return (
        <AdminLayout>
            <div className="p-6 md:p-8 bg-gray-50 min-h-screen">

                <h1 className="text-3xl font-bold text-[#29205B]">
                    Contact Messages
                </h1>

                <p className="text-gray-500 mt-2 mb-8">
                    Manage messages received from users.
                </p>

                <div className="bg-white rounded-2xl shadow-sm overflow-hidden">

                    <div className="p-5 border-b">
                        <h2 className="text-xl font-bold text-[#29205B]">
                            All Messages ({contacts.length})
                        </h2>
                    </div>

                    {loading ? (
                        <p className="p-6 text-center">Loading Messages...</p>
                    ) : contacts.length === 0 ? (
                        <p className="p-6 text-center text-gray-500">
                            No Messages Found
                        </p>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">

                                <thead className="bg-[#29205B] text-white">
                                    <tr>
                                        <th className="p-4">Name</th>
                                        <th className="p-4">Email</th>
                                        <th className="p-4">Subject</th>
                                        <th className="p-4">Message</th>
                                        <th className="p-4">Date</th>
                                        <th className="p-4">Action</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {contacts.map((contact) => (
                                        <tr key={contact._id} className="border-b hover:bg-gray-50">

                                            <td className="p-4 font-semibold text-gray-800">
                                                {contact.name}
                                            </td>

                                            <td className="p-4 text-gray-600">
                                                {contact.email}
                                            </td>

                                            <td className="p-4 text-gray-700">
                                                {contact.subject}
                                            </td>

                                            <td className="p-4 text-gray-600 max-w-xs">
                                                {contact.message}
                                            </td>

                                            <td className="p-4 text-sm text-gray-500">
                                                {new Date(contact.createdAt).toLocaleDateString()}
                                            </td>

                                            <td className="p-4">
                                                <button
                                                    onClick={() => deleteContact(contact._id)}
                                                    className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
                                                >
                                                    Delete
                                                </button>
                                            </td>

                                        </tr>
                                    ))}
                                </tbody>

                            </table>
                        </div>
                    )}
                </div>
            </div>
        </AdminLayout>
    );
}

export default AdminContacts;
