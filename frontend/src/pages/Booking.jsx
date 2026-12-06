
import { useState, useEffect } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import API_URL from "../config/api";

function Booking() {
    const { id } = useParams();
    const navigate = useNavigate();
    const location = useLocation();

    const type = location.pathname.split("/")[2];

    const [destination, setDestination] = useState(null);
    const [loading, setLoading] = useState(true);
    const [customerName, setCustomerName] = useState("");
    const [email, setEmail] = useState("");
    const [travelDate, setTravelDate] = useState("");
    const [persons, setPersons] = useState(1);

    useEffect(() => {
        const token = sessionStorage.getItem("token");

        if (!token) {
            navigate("/login", { replace: true });
            return;
        }

        const apiUrl = type === "destination"
            ? `${API_URL}/api/destinations`
            : `${API_URL}/api/packages`;

        const fetchData = async () => {
            try {
                setLoading(true);

                const response = await fetch(apiUrl);

                if (!response.ok) {
                    throw new Error("Unable to fetch data");
                }

                const data = await response.json();

                console.log("Fetched Data:", data);
                console.log("Booking ID:", id);

                const selected = data.find(
                    item => String(item._id) === String(id)
                );

                console.log("Selected Item:", selected);

                setDestination(selected || null);

            } catch (error) {
                console.log("Fetch Error:", error);
                setDestination(null);
            } finally {
                setLoading(false);
            }
        };

        fetchData();

    }, [id, type, navigate]);

    const price = Number(destination?.price || 0);
    const totalPrice = price * Number(persons);

    const handleBooking = async (e) => {
        e.preventDefault();

        const token = sessionStorage.getItem("token");

        if (!token) {
            navigate("/login", { replace: true });
            return;
        }

        try {
            const bookingData = {
                customerName,
                email,
                travelDate,
                persons: Number(persons),
                totalPrice
            };

            if (type === "destination") {
                bookingData.destination = id;
            } else {
                bookingData.package = id;
            }

            const response = await fetch(
                `${API_URL}/api/bookings`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${token}`
                    },
                    body: JSON.stringify(bookingData)
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Booking Failed");
            }

            alert("Booking Successful!");
            navigate("/booking-history");

        } catch (error) {
            alert(error.message);
        }
    };

    if (loading) {
        return (
            <p className="text-center py-20">
                Loading...
            </p>
        );
    }

    if (!destination) {
        return (
            <div className="text-center py-20">
                <h2 className="text-2xl font-bold text-red-500">
                    {type === "destination"
                        ? "Destination Not Found!"
                        : "Package Not Found!"}
                </h2>

                <button
                    onClick={() => navigate(
                        type === "destination" ? "/destinations" : "/packages"
                    )}
                    className="mt-5 bg-orange-500 text-white px-6 py-3 rounded-lg"
                >
                    Back
                </button>
            </div>
        );
    }

    return (
        <div className="max-w-2xl mx-auto px-5 py-16">

            <h1 className="text-3xl font-bold text-center mb-8">
                Book Your Trip
            </h1>

            <form
                onSubmit={handleBooking}
                className="bg-white shadow-xl rounded-2xl p-8 space-y-5"
            >

                <h2 className="text-2xl font-bold text-orange-500">
                    {destination.name}
                </h2>

                <p className="text-gray-500">
                    {destination.location}
                </p>

                <div>
                    <label className="block font-semibold mb-2">
                        Customer Name
                    </label>

                    <input
                        type="text"
                        value={customerName}
                        onChange={e => setCustomerName(e.target.value)}
                        placeholder="Enter your name"
                        required
                        className="w-full border p-3 rounded-lg"
                    />
                </div>

                <div>
                    <label className="block font-semibold mb-2">
                        Email
                    </label>

                    <input
                        type="email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        placeholder="Enter your email"
                        required
                        className="w-full border p-3 rounded-lg"
                    />
                </div>

                <div>
                    <label className="block font-semibold mb-2">
                        Travel Date
                    </label>

                    <input
                        type="date"
                        value={travelDate}
                        min={new Date().toISOString().split("T")[0]}
                        onChange={e => setTravelDate(e.target.value)}
                        required
                        className="w-full border p-3 rounded-lg"
                    />
                </div>

                <div>
                    <label className="block font-semibold mb-2">
                        Number of Persons
                    </label>

                    <input
                        type="number"
                        min="1"
                        value={persons}
                        onChange={e => setPersons(e.target.value)}
                        required
                        className="w-full border p-3 rounded-lg"
                    />
                </div>

                <div className="bg-orange-50 p-4 rounded-lg">
                    <p className="font-semibold">
                        Price Per Person: ₹{price}
                    </p>

                    <p className="text-xl font-bold text-orange-500 mt-2">
                        Total Price: ₹{totalPrice}
                    </p>
                </div>

                <button
                    type="submit"
                    className="w-full bg-orange-500 text-white py-3 rounded-lg hover:bg-orange-600 transition"
                >
                    Confirm Booking
                </button>

            </form>
        </div>
    );
}

export default Booking;
