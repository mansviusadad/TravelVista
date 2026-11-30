
import { useState } from "react";

function AdminLogin() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = (e) => {
        e.preventDefault();

        console.log("Admin Email:", email);
        console.log("Admin Password:", password);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#eee5ff] via-[#e4d5ff] to-[#d8c4ff] px-4 py-10">

            {/* Background Decorations */}
            <div className="absolute top-10 left-10 w-40 h-40 rounded-full bg-purple-300/30 blur-3xl"></div>
            <div className="absolute bottom-10 right-10 w-52 h-52 rounded-full bg-violet-300/40 blur-3xl"></div>

            {/* Login Card */}
            <div className="relative w-full max-w-md bg-white rounded-[28px] p-8 sm:p-10 shadow-[0_20px_60px_rgba(100,60,160,0.18)] border border-white">

                <div className="text-center mb-8">

                    <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-gradient-to-br from-violet-500 to-purple-700 flex items-center justify-center shadow-lg shadow-purple-200">
                        <span className="text-3xl text-white">🛡️</span>
                    </div>

                    <h1 className="text-3xl font-extrabold text-gray-800">
                        Travel<span className="text-violet-600">Vista.</span>
                    </h1>

                    <h2 className="text-2xl font-bold text-gray-800 mt-5">
                        Admin Login
                    </h2>

                    <p className="text-gray-500 text-sm mt-2">
                        Welcome back! Login to manage your website.
                    </p>

                </div>

                <form onSubmit={handleLogin}>

                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Email Address
                    </label>

                    <input
                        type="email"
                        placeholder="Enter admin email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="w-full bg-[#f8f5ff] border border-purple-100 rounded-xl px-4 py-3 mb-5 text-gray-700 outline-none focus:border-violet-500 focus:ring-4 focus:ring-violet-100 transition"
                    />

                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Password
                    </label>

                    <input
                        type="password"
                        placeholder="Enter admin password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        className="w-full bg-[#f8f5ff] border border-purple-100 rounded-xl px-4 py-3 mb-7 text-gray-700 outline-none focus:border-violet-500 focus:ring-4 focus:ring-violet-100 transition"
                    />

                    <button
                        type="submit"
                        className="w-full py-3.5 rounded-xl bg-gradient-to-r from-violet-600 to-purple-500 text-white font-bold shadow-lg shadow-purple-200 hover:from-violet-700 hover:to-purple-600 hover:-translate-y-1 transition duration-300"
                    >
                        Login to Dashboard →
                    </button>

                </form>

                <p className="text-center text-gray-400 text-xs mt-7">
                    © 2026 TravelVista Admin Panel
                </p>

            </div>
        </div>
    );
}

export default AdminLogin;
