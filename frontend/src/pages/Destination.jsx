
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import API_URL from "../config/api";

function Destination() {

    const [destinations, setDestinations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetch (`${API_URL}/api/destinations`)
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Failed to fetch destinations");
                }
                return response.json();
            })
            .then((data) => {
                setDestinations(data);
                setLoading(false);
            })
            .catch((error) => {
                console.log("Error:", error);
                setError("Unable to load destinations. Please try again.");
                setLoading(false);
            });
    }, []);

    return (
        <div
            id="destinations"
            className="max-w-7xl mx-auto px-5 py-16 scroll-mt-24"
        >

            {/* Heading */}
            <div className="text-center mb-10">
                <h1 className="text-4xl font-bold">
                    Explore Destinations
                </h1>

                <p className="mt-3 text-gray-500">
                    Discover beautiful places and plan your next adventure.
                </p>
            </div>

            {/* Loading */}
            {loading && (
                <p className="text-center text-lg">
                    Loading Destinations...
                </p>
            )}

            {/* Error */}
            {error && (
                <p className="text-center text-red-500">
                    {error}
                </p>
            )}

            {/* Empty Data */}
            {!loading && !error && destinations.length === 0 && (
                <p className="text-center text-gray-500">
                    No Destinations Available.
                </p>
            )}

            {/* Destination Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

                {destinations.map((destination) => (

                    <div
                        key={destination._id}
                        className="rounded-2xl overflow-hidden shadow-lg transition-all duration-300 hover:-translate-y-3 hover:shadow-2xl hover:shadow-orange-500/30"
                    >

                        <div className="overflow-hidden">
                            <img
                                src={destination.image}
                                alt={destination.name}
                                className="w-full h-56 object-cover transition-transform duration-500 hover:scale-110"
                            />
                        </div>

                        <div className="p-5">

                            <h2 className="text-xl font-bold">
                                {destination.name}
                            </h2>

                            <p className="text-gray-500 mt-1">
                                {destination.location}
                            </p>

                            <p className="my-3">
                                {destination.description}
                            </p>

                            <p className="text-orange-500 font-bold mb-4">
                                Price: ₹{destination.price}
                            </p>

                            <Link
                                to={`/destination/${destination._id}`}
                                className="inline-block bg-orange-500 text-white px-5 py-2 rounded-lg hover:bg-orange-600 transition duration-300"
                            >
                                Explore More
                            </Link>

                        </div>
                    </div>

                ))}

            </div>
        </div>
    );
}

export default Destination;
