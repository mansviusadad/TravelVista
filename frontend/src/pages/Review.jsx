
import React, { useState, useEffect } from "react";
import { Star } from "lucide-react";
import API_URL from "../config/api";

function Review() {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [comment, setComment] = useState("");
  const [destinations, setDestinations] = useState([]);
  const [destination, setDestination] = useState("");
  const [loading, setLoading] = useState(false);

  const user = JSON.parse(sessionStorage.getItem("user") || "null");
  const token = sessionStorage.getItem("token");

  // Fetch Destinations
  useEffect(() => {
    const fetchDestinations = async () => {
      try {
        const response = await fetch(
          `${API_URL}/api/destinations`
        );

        const data = await response.json();

        if (response.ok) {
          setDestinations(data);
        }
      } catch (error) {
        console.log("Destination Error:", error);
      }
    };

    fetchDestinations();
  }, []);

  // Submit Review
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user || !token) {
      alert("Please Login First!");
      return;
    }

    if (!destination) {
      alert("Please Select Destination!");
      return;
    }

    if (rating === 0) {
      alert("Please Select Rating!");
      return;
    }

    if (!comment.trim()) {
      alert("Please Write Your Feedback!");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        `${API_URL}/api/reviews`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            name: user.name,
            email: user.email,
            destination,
            rating,
            comment,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Review Submission Failed");
      }

      alert("Review Submitted Successfully!");

      setRating(0);
      setComment("");
      setDestination("");

    } catch (error) {
      console.log("Review Error:", error);
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F3EFFB] py-12 px-4">

      <div className="max-w-xl mx-auto bg-white rounded-3xl shadow-lg p-8">

        <h1 className="text-3xl font-bold text-[#29205B] text-center">
          Share Your Experience
        </h1>

        <p className="text-gray-500 text-center mt-2 mb-8">
          Your feedback helps us improve our travel experiences.
        </p>

        {!user || !token ? (
          <p className="text-center text-red-500 font-semibold">
            Please Login to Submit Your Review.
          </p>
        ) : (
          <form onSubmit={handleSubmit}>

            {/* User Details */}
            <div className="bg-[#F3EFFB] rounded-xl p-4 mb-6">
              <p className="font-semibold text-[#29205B]">
                {user.name}
              </p>
              <p className="text-gray-500 text-sm mt-1">
                {user.email}
              </p>
            </div>

            {/* Destination */}
            <label className="block font-semibold text-[#29205B] mb-2">
              Select Destination
            </label>

            <select
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="w-full border border-gray-200 rounded-xl p-3 mb-6 outline-none focus:border-[#E88A38]"
              required
            >
              <option value="">Choose Destination</option>

              {destinations.map((item) => (
                <option key={item._id} value={item._id}>
                  {item.name}
                </option>
              ))}
            </select>

            {/* Star Rating */}
            <label className="block font-semibold text-[#29205B] mb-3">
              Rate Your Experience
            </label>

            <div className="flex justify-center gap-3 mb-8">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHover(star)}
                  onMouseLeave={() => setHover(0)}
                  className="transition-transform hover:scale-110"
                >
                  <Star
                    size={38}
                    fill={
                      star <= (hover || rating)
                        ? "#F59E0B"
                        : "none"
                    }
                    color={
                      star <= (hover || rating)
                        ? "#F59E0B"
                        : "#CBD5E1"
                    }
                  />
                </button>
              ))}
            </div>

            {/* Feedback */}
            <label className="block font-semibold text-[#29205B] mb-2">
              Your Feedback
            </label>

            <textarea
              rows="5"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Share your travel experience..."
              className="w-full border border-gray-200 rounded-xl p-4 outline-none focus:border-[#E88A38] resize-none"
              required
            />

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full mt-6 bg-[#E88A38] hover:bg-[#D87525] disabled:opacity-60 text-white font-semibold py-3 rounded-xl transition"
            >
              {loading ? "Submitting..." : "Submit Review"}
            </button>

          </form>
        )}

      </div>
    </div>
  );
}

export default Review;
