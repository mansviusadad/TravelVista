
import { useEffect, useState } from "react";
import AdminLayout from "../layout/AdminLayout";
import API_URL from "../../config/api";

function AdminReviews() {

    const [reviews, setReviews] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchReviews = async () => {
        try {
            const response = await fetch(`${API_URL}/api/reviews`);
            const data = await response.json();

            if (response.ok) {
                setReviews(data);
            }
        } catch (error) {
            console.log("Error fetching reviews:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchReviews();
    }, []);

    const deleteReview = async (id) => {
        if (!window.confirm("Are you sure you want to delete this review?")) {
            return;
        }

        try {
            const response = await fetch(
                `${API_URL}/api/reviews/${id}`,
                { method: "DELETE" }
            );

            if (response.ok) {
                setReviews(reviews.filter((review) => review._id !== id));
                alert("Review Deleted Successfully!");
            }
        } catch (error) {
            console.log("Delete Error:", error);
        }
    };

    return (
        <AdminLayout>
            <div className="p-6 md:p-8 bg-gray-50 min-h-screen">

                <h1 className="text-3xl font-bold text-[#29205B]">
                    Reviews & Feedback
                </h1>

                <p className="text-gray-500 mt-2 mb-8">
                    Manage customer reviews and feedback.
                </p>

                <div className="bg-white rounded-2xl shadow-sm overflow-hidden">

                    <div className="p-5 border-b">
                        <h2 className="text-xl font-bold text-[#29205B]">
                            All Reviews ({reviews.length})
                        </h2>
                    </div>

                    {loading ? (
                        <p className="p-6 text-center">Loading Reviews...</p>
                    ) : reviews.length === 0 ? (
                        <p className="p-6 text-center text-gray-500">
                            No Reviews Found
                        </p>
                    ) : (
                        <div className="overflow-x-auto">

                            <table className="w-full text-left">

                                <thead className="bg-[#29205B] text-white">
                                    <tr>
                                        <th className="p-4">User</th>
                                        <th className="p-4">Destination</th>
                                        <th className="p-4">Rating</th>
                                        <th className="p-4">Feedback</th>
                                        <th className="p-4">Action</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {reviews.map((review) => (
                                        <tr key={review._id} className="border-b hover:bg-gray-50">

                                            <td className="p-4">
                                                <p className="font-semibold text-gray-800">
                                                    {review.name}
                                                </p>
                                                <p className="text-sm text-gray-500">
                                                    {review.email}
                                                </p>
                                            </td>

                                            <td className="p-4">
                                                {review.destination?.name || "N/A"}
                                            </td>

                                            <td className="p-4 text-yellow-500 font-bold">
                                                {"★".repeat(review.rating)}
                                                <span className="text-gray-300">
                                                    {"★".repeat(5 - review.rating)}
                                                </span>
                                            </td>

                                            <td className="p-4 max-w-xs text-gray-600">
                                                {review.comment}
                                            </td>

                                            <td className="p-4">
                                                <button
                                                    onClick={() => deleteReview(review._id)}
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

export default AdminReviews;
