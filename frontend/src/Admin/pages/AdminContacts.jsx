
import { useEffect, useState } from "react";
import AdminLayout from "../layout/AdminLayout";
import API_URL from "../../config/api";
import { User, Mail, CalendarDays, MessageSquare, Trash2 } from "lucide-react";

function AdminContacts() {

    const [contacts, setContacts] = useState([]);
    const [loading, setLoading] = useState(true);

    // Fetch Contacts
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

    // Delete Contact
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
            <div className="w-full max-w-full min-h-screen overflow-x-hidden bg-gray-50 rounded-2xl p-3 sm:p-4 md:p-6">

                {/* Header */}
                <div className="mb-6 md:mb-8">
                    <h1 className="text-2xl sm:text-3xl font-bold text-[#29205B]">
                        Contact Messages
                    </h1>

                    <p className="text-gray-500 mt-2 text-sm sm:text-base">
                        Manage messages received from users.
                    </p>
                </div>

                {/* Messages Container */}
                <div className="bg-white rounded-2xl shadow-sm overflow-hidden">

                    {/* Title */}
                    <div className="p-4 sm:p-5 border-b">
                        <h2 className="text-lg sm:text-xl font-bold text-[#29205B]">
                            All Messages ({contacts.length})
                        </h2>
                    </div>

                    {loading ? (

                        <p className="p-6 text-center text-[#29205B]">
                            Loading Messages...
                        </p>

                    ) : contacts.length === 0 ? (

                        <p className="p-6 text-center text-gray-500">
                            No Messages Found
                        </p>

                    ) : (

                        <>

                            {/* DESKTOP TABLE */}
                            <div className="hidden md:block w-full overflow-hidden">

                                <table className="w-full table-fixed text-left">

                                    <thead className="bg-[#29205B] text-white">
                                        <tr>
                                            <th className="p-4 w-[14%]">Name</th>
                                            <th className="p-4 w-[19%]">Email</th>
                                            <th className="p-4 w-[16%]">Subject</th>
                                            <th className="p-4 w-[25%]">Message</th>
                                            <th className="p-4 w-[13%]">Date</th>
                                            <th className="p-4 w-[13%]">Action</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {contacts.map((contact) => (

                                            <tr
                                                key={contact._id}
                                                className="border-b hover:bg-gray-50 transition"
                                            >

                                                {/* Name */}
                                                <td className="p-4 font-semibold text-gray-800 break-words">
                                                    {contact.name}
                                                </td>

                                                {/* Email */}
                                                <td className="p-4 text-gray-600 break-all">
                                                    {contact.email}
                                                </td>

                                                {/* Subject */}
                                                <td className="p-4 text-gray-700 break-words">
                                                    {contact.subject}
                                                </td>

                                                {/* Message */}
                                                <td className="p-4 text-gray-600 break-words whitespace-pre-wrap">
                                                    {contact.message}
                                                </td>

                                                {/* Date */}
                                                <td className="p-4 text-sm text-gray-500">
                                                    {contact.createdAt
                                                        ? new Date(contact.createdAt).toLocaleDateString("en-IN")
                                                        : "Not Available"}
                                                </td>

                                                {/* Action */}
                                                <td className="p-4">
                                                    <button
                                                        onClick={() => deleteContact(contact._id)}
                                                        className="inline-flex items-center gap-2 bg-red-500 text-white px-3 py-2 rounded-lg hover:bg-red-600 transition text-sm"
                                                    >
                                                        <Trash2 size={16} />
                                                        Delete
                                                    </button>
                                                </td>

                                            </tr>

                                        ))}
                                    </tbody>

                                </table>

                            </div>

                            {/* MOBILE MESSAGE CARDS */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-3 sm:p-4 md:hidden">

                                {contacts.map((contact, index) => (

                                    <div
                                        key={contact._id}
                                        className="bg-gray-50 border border-gray-100 rounded-2xl p-4 min-w-0"
                                    >

                                        {/* Name */}
                                        <div className="flex items-center gap-3 mb-4 min-w-0">

                                            <div className="w-11 h-11 shrink-0 rounded-full bg-[#E5D8FA] text-[#29205B] flex items-center justify-center">
                                                <User size={22} />
                                            </div>

                                            <div className="min-w-0">
                                                <p className="text-xs text-gray-400">
                                                    Message {index + 1}
                                                </p>

                                                <h3 className="font-bold text-[#29205B] break-words">
                                                    {contact.name}
                                                </h3>
                                            </div>

                                        </div>

                                        {/* Email */}
                                        <div className="flex items-start gap-2 mb-3 min-w-0">

                                            <Mail
                                                size={17}
                                                className="text-[#E88A38] shrink-0 mt-1"
                                            />

                                            <p className="text-sm text-gray-600 break-all min-w-0">
                                                {contact.email}
                                            </p>

                                        </div>

                                        {/* Subject */}
                                        <div className="flex items-start gap-2 mb-3">

                                            <MessageSquare
                                                size={17}
                                                className="text-[#E88A38] shrink-0 mt-1"
                                            />

                                            <p className="text-sm font-semibold text-gray-700 break-words">
                                                {contact.subject}
                                            </p>

                                        </div>

                                        {/* Message */}
                                        <div className="bg-white rounded-xl p-3 mb-3 min-w-0">

                                            <p className="text-xs font-semibold text-[#29205B] mb-1">
                                                Message
                                            </p>

                                            <p className="text-sm text-gray-600 break-words whitespace-pre-wrap">
                                                {contact.message}
                                            </p>

                                        </div>

                                        {/* Date */}
                                        <div className="flex items-center gap-2 mb-4">

                                            <CalendarDays
                                                size={17}
                                                className="text-[#E88A38] shrink-0"
                                            />

                                            <p className="text-sm text-gray-500">
                                                {contact.createdAt
                                                    ? new Date(contact.createdAt).toLocaleDateString("en-IN")
                                                    : "Not Available"}
                                            </p>

                                        </div>

                                        {/* Delete Button */}
                                        <button
                                            onClick={() => deleteContact(contact._id)}
                                            className="w-full flex items-center justify-center gap-2 bg-red-500 text-white px-4 py-2.5 rounded-xl hover:bg-red-600 transition text-sm font-semibold"
                                        >
                                            <Trash2 size={16} />
                                            Delete Message
                                        </button>

                                    </div>

                                ))}

                            </div>

                        </>

                    )}

                </div>

            </div>
        </AdminLayout>
    );
}

export default AdminContacts;
