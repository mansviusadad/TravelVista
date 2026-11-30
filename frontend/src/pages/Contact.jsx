
import { useState } from "react";
import API_URL from "../config/api";
import {
    FaMapMarkerAlt,
    FaPhoneAlt,
    FaEnvelope,
    FaPaperPlane
} from "react-icons/fa";

function Contact() {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: ""
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);

            const response = await fetch(`${API_URL}/api/contacts`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(formData)
            });

            const data = await response.json();

            if (response.ok) {
                alert("Thank you! Your message has been received.");

                setFormData({
                    name: "",
                    email: "",
                    subject: "",
                    message: ""
                });
            } else {
                alert(data.message || "Unable to send message.");
            }

        } catch (error) {
            console.log("Contact Error:", error);
            alert("Server Error! Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-[#fffaf5] min-h-screen">

            <section className="bg-gradient-to-r from-indigo-950 via-purple-800 to-violet-600 py-20 px-5 text-center text-white">
                <p className="text-purple-200 font-semibold tracking-widest">
                    GET IN TOUCH
                </p>

                <h1 className="text-4xl md:text-5xl font-extrabold mt-4">
                    Contact Us
                </h1>

                <p className="text-white/80 mt-4 max-w-xl mx-auto">
                    Have questions about your next trip? We are here to help you.
                </p>
            </section>

            <section className="max-w-7xl mx-auto px-5 py-16">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    <div className="bg-gradient-to-br from-indigo-950 to-purple-800 text-white rounded-3xl p-8">
                        <h2 className="text-2xl font-bold">
                            Let's Talk!
                        </h2>

                        <p className="text-purple-200 mt-3">
                            Contact us for travel information and support.
                        </p>

                        <div className="mt-10 space-y-8">

                            <div className="flex gap-4 items-center">
                                <div className="bg-white/15 p-4 rounded-xl">
                                    <FaMapMarkerAlt className="text-xl" />
                                </div>
                                <div>
                                    <h3 className="font-bold">Our Location</h3>
                                    <p className="text-purple-200 text-sm">Junagadh, Gujarat, India</p>
                                </div>
                            </div>

                            <div className="flex gap-4 items-center">
                                <div className="bg-white/15 p-4 rounded-xl">
                                    <FaPhoneAlt className="text-xl" />
                                </div>
                                <div>
                                    <h3 className="font-bold">Phone Number</h3>
                                    <p className="text-purple-200 text-sm">+91 98765 43210</p>
                                </div>
                            </div>

                            <div className="flex gap-4 items-center">
                                <div className="bg-white/15 p-4 rounded-xl">
                                    <FaEnvelope className="text-xl" />
                                </div>
                                <div>
                                    <h3 className="font-bold">Email Address</h3>
                                    <p className="text-purple-200 text-sm">travelvista@gmail.com</p>
                                </div>
                            </div>

                        </div>
                    </div>

                    <div className="lg:col-span-2 bg-white rounded-3xl shadow-xl p-7 md:p-10">
                        <h2 className="text-3xl font-bold text-gray-800">
                            Send Us a Message
                        </h2>

                        <p className="text-gray-500 mt-2 mb-8">
                            Fill out the form below and we will get back to you.
                        </p>

                        <form onSubmit={handleSubmit} className="space-y-5">

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                <input
                                    type="text"
                                    name="name"
                                    placeholder="Your Name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    className="w-full p-4 rounded-xl border border-gray-200 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
                                />

                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Your Email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    className="w-full p-4 rounded-xl border border-gray-200 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
                                />
                            </div>

                            <input
                                type="text"
                                name="subject"
                                placeholder="Subject"
                                value={formData.subject}
                                onChange={handleChange}
                                required
                                className="w-full p-4 rounded-xl border border-gray-200 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
                            />

                            <textarea
                                name="message"
                                rows="5"
                                placeholder="Write your message..."
                                value={formData.message}
                                onChange={handleChange}
                                required
                                className="w-full p-4 rounded-xl border border-gray-200 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100 resize-none"
                            ></textarea>

                            <button
                                type="submit"
                                disabled={loading}
                                className="flex items-center gap-3 bg-purple-700 text-white px-8 py-4 rounded-xl font-bold hover:bg-purple-800 hover:shadow-lg transition duration-300 disabled:opacity-60"
                            >
                                {loading ? "Sending..." : "Send Message"}
                                {!loading && <FaPaperPlane />}
                            </button>

                        </form>
                    </div>

                </div>
            </section>
        </div>
    );
}

export default Contact;
