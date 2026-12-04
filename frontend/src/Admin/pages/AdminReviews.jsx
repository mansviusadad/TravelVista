
import { useEffect, useState } from "react";
import AdminLayout from "../layout/AdminLayout";
import API_URL from "../../config/api";
import { Star, User, Mail, MapPin, Trash2 } from "lucide-react";

function AdminReviews() {

    const [reviews, setReviews] = useState([]);
    const [loading, setLoading] = useState(true);

    // Fetch Reviews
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

    // Delete Review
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
                setReviews((prevReviews) =>
                    prevReviews.filter((review) => review._id !== id)
                );

                alert("Review Deleted Successfully!");
            }
        } catch (error) {
            console.log("Delete Error:", error);
        }
    };

    // Rating Stars
    const RatingStars = ({ rating }) => {
        const safeRating = Math.min(5, Math.max(0, Number(rating) || 0));

        return (
            <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                        key={star}
                        size={16}
                        className={
                            star <= safeRating
                                ? "fill-yellow-400 text-yellow-400"
                                : "text-gray-300"
                        }
                    />
                ))}
            </div>
        );
    };

    return (
        <AdminLayout>
            <div className="w-full max-w-full min-h-screen overflow-x-hidden bg-gray-50 rounded-2xl p-3 sm:p-4 md:p-6">

                {/* Header */}
                <div className="mb-6 md:mb-8">
                    <h1 className="text-2xl sm:text-3xl font-bold text-[#29205B]">
                        Reviews & Feedback
                    </h1>

                    <p className="text-gray-500 mt-2 text-sm sm:text-base">
                        Manage customer reviews and feedback.
                    </p>
                </div>

                {/* Reviews Container */}
                <div className="bg-white rounded-2xl shadow-sm overflow-hidden">

                    {/* Title */}
                    <div className="p-4 sm:p-5 border-b">
                        <h2 className="text-lg sm:text-xl font-bold text-[#29205B]">
                            All Reviews ({reviews.length})
                        </h2>
                    </div>

                    {loading ? (

                        <p className="p-6 text-center text-[#29205B]">
                            Loading Reviews...
                        </p>

                    ) : reviews.length === 0 ? (

                        <p className="p-6 text-center text-gray-500">
                            No Reviews Found
                        </p>

                    ) : (

                        <>

                            {/* DESKTOP TABLE */}
                            <div className="hidden md:block w-full overflow-hidden">

                                <table className="w-full table-fixed text-left">

                                    <thead className="bg-[#29205B] text-white">
                                        <tr>
                                            <th className="p-4 w-[20%]">User</th>
                                            <th className="p-4 w-[17%]">Destination</th>
                                            <th className="p-4 w-[15%]">Rating</th>
                                            <th className="p-4 w-[33%]">Feedback</th>
                                            <th className="p-4 w-[15%]">Action</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {reviews.map((review) => (

                                            <tr
                                                key={review._id}
                                                className="border-b hover:bg-gray-50 transition"
                                            >

                                                {/* User */}
                                                <td className="p-4 min-w-0">
                                                    <p className="font-semibold text-gray-800 break-words">
                                                        {review.name}
                                                    </p>

                                                    <p className="text-sm text-gray-500 break-all">
                                                        {review.email}
                                                    </p>
                                                </td>

                                                {/* Destination */}
                                                <td className="p-4 text-gray-700 break-words">
                                                    {review.destination?.name || "N/A"}
                                                </td>

                                                {/* Rating */}
                                                <td className="p-4">
                                                    <RatingStars rating={review.rating} />
                                                </td>

                                                {/* Feedback */}
                                                <td className="p-4 text-gray-600 break-words">
                                                    {review.comment}
                                                </td>

                                                {/* Action */}
                                                <td className="p-4">
                                                    <button
                                                        onClick={() => deleteReview(review._id)}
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

                            {/* MOBILE REVIEW CARDS */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-3 sm:p-4 md:hidden">

                                {reviews.map((review, index) => (

                                    <div
                                        key={review._id}
                                        className="bg-gray-50 border border-gray-100 rounded-2xl p-4 min-w-0"
                                    >

                                        {/* User Details */}
                                        <div className="flex items-center gap-3 mb-4 min-w-0">

                                            <div className="w-11 h-11 shrink-0 rounded-full bg-[#E5D8FA] text-[#29205B] flex items-center justify-center">
                                                <User size={22} />
                                            </div>

                                            <div className="min-w-0">
                                                <p className="text-xs text-gray-400">
                                                    Review {index + 1}
                                                </p>

                                                <h3 className="font-bold text-[#29205B] break-words">
                                                    {review.name}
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
                                                {review.email}
                                            </p>
                                        </div>

                                        {/* Destination */}
                                        <div className="flex items-start gap-2 mb-3">
                                            <MapPin
                                                size={17}
                                                className="text-[#E88A38] shrink-0 mt-1"
                                            />

                                            <p className="text-sm text-gray-600 break-words">
                                                {review.destination?.name || "N/A"}
                                            </p>
                                        </div>

                                        {/* Rating */}
                                        <div className="mb-3">
                                            <RatingStars rating={review.rating} />
                                        </div>

                                        {/* Feedback */}
                                        <div className="bg-white rounded-xl p-3 mb-4">
                                            <p className="text-xs font-semibold text-[#29205B] mb-1">
                                                Feedback
                                            </p>

                                            <p className="text-sm text-gray-600 break-words whitespace-pre-wrap">
                                                {review.comment}
                                            </p>
                                        </div>

                                        {/* Delete Button */}
                                        <button
                                            onClick={() => deleteReview(review._id)}
                                            className="w-full flex items-center justify-center gap-2 bg-red-500 text-white px-4 py-2.5 rounded-xl hover:bg-red-600 transition text-sm font-semibold"
                                        >
                                            <Trash2 size={16} />
                                            Delete Review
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

export default AdminReviews;
