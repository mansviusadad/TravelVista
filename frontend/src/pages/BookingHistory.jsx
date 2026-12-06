
import { useState, useEffect } from "react";
import API_URL from "../config/api";

function BookingHistory() {

    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const fetchBookings = async () => {

            try {

                // Get Token From Current Tab Session
                const token = sessionStorage.getItem("token");

                if (!token) {
                    console.log("User token not found!");
                    setBookings([]);
                    return;
                }

                const response = await fetch(`${API_URL}/api/bookings`, {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    }
                });

                if (!response.ok) {
                    throw new Error("Unable to Load Bookings");
                }

                const data = await response.json();

                setBookings(Array.isArray(data) ? data : []);

            } catch (error) {

                console.error("Booking History Error:", error);

            } finally {

                setLoading(false);

            }

        };

        fetchBookings();

    }, []);

    if (loading) {
        return (
            <p className="text-center py-20">
                Loading Bookings...
            </p>
        );
    }

    return (

        <div className="max-w-6xl mx-auto px-5 py-16">

            <h1 className="text-3xl font-bold text-center mb-10">
                My Booking History
            </h1>

            {bookings.length === 0 ? (

                <p className="text-center text-gray-500">
                    No Bookings Found
                </p>

            ) : (

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                    {bookings.map((booking) => {

                        const bookingName =
                            booking.package?.name ||
                            booking.destination?.name ||
                            "Booking";

                        return (

                            <div
                                key={booking._id}
                                className="bg-white shadow-lg rounded-xl p-6"
                            >

                                <h2 className="text-xl font-bold text-orange-500 mb-3">
                                    {bookingName}
                                </h2>

                                <p>
                                    Customer: {booking.customerName}
                                </p>

                                <p>
                                    Email: {booking.email}
                                </p>

                                <p>
                                    Travel Date:{" "}
                                    {booking.travelDate
                                        ? new Date(booking.travelDate).toLocaleDateString()
                                        : "N/A"}
                                </p>

                                <p>
                                    Persons: {booking.persons}
                                </p>

                                <p className="font-bold text-lg mt-3">
                                    Total Price: ₹{booking.totalPrice}
                                </p>

                                <p className="mt-2">
                                    Status: {booking.status}
                                </p>

                            </div>

                        );

                    })}

                </div>

            )}

        </div>

    );

}

export default BookingHistory;
