
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API_URL from "../config/api";

function Packages() {

    const [packages, setPackages] = useState([]);
    const [loading, setLoading] = useState(true);

    // Fetch All Packages
    useEffect(() => {

        fetch(`${API_URL}/api/packages`)
            .then((res) => {
                if (!res.ok) {
                    throw new Error("Unable to fetch packages");
                }

                return res.json();
            })
            .then((data) => {
                setPackages(Array.isArray(data) ? data : []);
                setLoading(false);
            })
            .catch((err) => {
                console.log("Package Error:", err);
                setLoading(false);
            });

    }, []);

    return (

        <div className="bg-[#fffaf5] min-h-screen">

            {/* Hero Section */}
            <section className="relative overflow-hidden bg-gradient-to-r from-indigo-950 via-purple-800 to-violet-600 py-24 px-5 text-white">

                <div className="absolute -top-20 -right-20 w-80 h-80 bg-white/10 rounded-full"></div>

                <div className="absolute -bottom-32 -left-20 w-96 h-96 bg-white/10 rounded-full"></div>

                <div className="relative max-w-7xl mx-auto text-center">

                    <span className="inline-block bg-white/20 px-5 py-2 rounded-full text-sm font-semibold mb-5">
                        ✈ EXPLORE THE WORLD WITH US
                    </span>

                    <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
                        Discover Your Dream

                        <span className="block text-yellow-200">
                            Travel Packages
                        </span>
                    </h1>

                    <p className="max-w-2xl mx-auto mt-6 text-white/90 text-lg">
                        Find your perfect getaway, explore beautiful destinations
                        and create memories that last forever.
                    </p>

                    <a
                        href="#packages"
                        className="inline-block mt-8 bg-white text-orange-600 font-bold px-8 py-3 rounded-full shadow-lg hover:bg-gray-100 hover:scale-105 transition duration-300"
                    >
                        Explore Packages ↓
                    </a>

                </div>

            </section>

            {/* Packages Section */}
            <section
                id="packages"
                className="max-w-7xl mx-auto px-5 py-20"
            >

                <div className="text-center mb-14">

                    <p className="text-orange-500 font-bold tracking-widest uppercase">
                        Our Best Offers
                    </p>

                    <h2 className="text-3xl md:text-5xl font-extrabold text-gray-800 mt-3">
                        Popular Travel Packages
                    </h2>

                    <p className="text-gray-500 mt-4 max-w-xl mx-auto">
                        Choose your favourite destination and start your next adventure.
                    </p>

                </div>

                {/* Loading */}
                {loading ? (

                    <p className="text-center text-lg text-gray-500">
                        Loading Packages...
                    </p>

                ) : packages.length === 0 ? (

                    <p className="text-center text-gray-500">
                        No Packages Available.
                    </p>

                ) : (

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-9">

                        {packages.map((item) => (

                            <div
                                key={item._id}
                                className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-orange-200 hover:-translate-y-3 transition-all duration-500 border border-orange-100"
                            >

                                {/* Package Image */}
                                <div className="relative h-64 overflow-hidden">

                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                    />

                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>

                                    <span className="absolute top-4 left-4 bg-white text-orange-600 text-xs font-bold px-4 py-2 rounded-full shadow">
                                        ✦ POPULAR
                                    </span>

                                    <div className="absolute bottom-4 left-5 text-white">

                                        <h3 className="text-2xl font-bold">
                                            {item.name}
                                        </h3>

                                        <p className="text-sm text-white/90 mt-1">
                                            📍 {item.location}
                                        </p>

                                    </div>

                                </div>

                                {/* Package Details */}
                                <div className="p-6">

                                    <p className="text-gray-500 leading-relaxed min-h-16">
                                        {item.description}
                                    </p>

                                    <div className="flex items-center justify-between border-t border-gray-100 mt-5 pt-5">

                                        <div>

                                            <p className="text-xs text-gray-400 font-medium">
                                                PACKAGE PRICE
                                            </p>

                                            <p className="text-3xl font-extrabold text-orange-500 mt-1">
                                                ₹{item.price}
                                            </p>

                                        </div>

                                        {/* Book Package */}
                                        <Link
                                            to={`/booking/package/${item._id}`}
                                            className="bg-orange-500 text-white font-semibold px-5 py-3 rounded-xl hover:bg-orange-600 hover:shadow-lg hover:shadow-orange-200 transition duration-300"
                                        >
                                            Book Now →
                                        </Link>

                                    </div>

                                </div>

                            </div>

                        ))}

                    </div>

                )}

            </section>

            {/* Bottom Banner */}
            <section className="px-5 pb-20">

                <div className="max-w-7xl mx-auto bg-gradient-to-r from-gray-900 to-gray-800 rounded-3xl p-10 md:p-14 text-center text-white">

                    <h2 className="text-3xl md:text-4xl font-bold">
                        Your Next Adventure Starts Here!
                    </h2>

                    <p className="text-gray-300 mt-4">
                        Explore new places and make unforgettable memories with TravelVista.
                    </p>

                    <Link
                        to="/destinations"
                        className="inline-block mt-7 bg-orange-500 px-8 py-3 rounded-full font-bold hover:bg-orange-600 transition"
                    >
                        Explore Destinations →
                    </Link>

                </div>

            </section>

        </div>

    );
}

export default Packages;
