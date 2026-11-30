
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API_URL from "../config/api";

function DestinationDetails() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [destination, setDestination] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch(`${API_URL}/api/destinations`)
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Failed to fetch destinations");
                }
                return response.json();
            })
            .then((data) => {
                const selectedDestination = data.find(
                    (item) => String(item._id) === String(id)
                );

                setDestination(selectedDestination || null);
            })
            .catch((error) => {
                console.log("Error:", error);
                setDestination(null);
            })
            .finally(() => {
                setLoading(false);
            });
    }, [id]);

    if (loading) {
        return <p className="text-center py-20">Loading...</p>;
    }

    if (!destination) {
        return <p className="text-center py-20">Destination Not Found</p>;
    }

    return (
        <div className="max-w-6xl mx-auto px-5 py-16">

            <button
                onClick={() => navigate(-1)}
                className="bg-orange-500 text-white px-5 py-2 rounded-lg mb-6"
            >
                Back
            </button>

            <div className="grid md:grid-cols-2 gap-10 items-center">

                <img
                    src={destination.image}
                    alt={destination.name}
                    className="w-full h-96 object-cover rounded-2xl"
                />

                <div>
                    <h1 className="text-4xl font-bold mb-4">
                        {destination.name}
                    </h1>

                    <p className="text-gray-500 text-lg mb-4">
                        {destination.location}
                    </p>

                    <p className="text-lg mb-5">
                        {destination.description}
                    </p>

                    {destination.price && (
                        <p className="text-orange-500 text-2xl font-bold mb-5">
                            Price: ₹{destination.price}
                        </p>
                    )}

                    <button
                        onClick={() =>
                            navigate(`/booking/destination/${destination._id}`)
                        }
                        className="bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600"
                    >
                        Book Now
                    </button>
                </div>

            </div>
        </div>
    );
}

export default DestinationDetails;
