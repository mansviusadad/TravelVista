
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import API_URL from "../config/api";

function Signup() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const navigate = useNavigate();

    const handleSignup = async (e) => {
        e.preventDefault();

        // Name Validation
        const nameRegex = /^[A-Za-z\s]+$/;

        if (!nameRegex.test(name.trim())) {
            alert("Name should contain only letters and spaces!");
            return;
        }

        if (name.trim().length < 2) {
            alert("Name must contain at least 2 characters!");
            return;
        }

        try {
            const response = await fetch(`${API_URL}/api/users/signup`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    name: name.trim(),
                    email: email.trim(),
                    password
                })
            });

            const data = await response.json();

            if (response.ok) {
                alert("Registration Successful! Please Login.");

                setName("");
                setEmail("");
                setPassword("");
                setShowPassword(false);

                navigate("/login", { replace: true });

            } else {
                alert(data.message);
            }

        } catch (error) {
            console.log("Signup Error:", error);
            alert("Registration Failed!");
        }
    };

    return (
        <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#21113f] via-[#56318c] to-[#a78bfa] px-5 py-10">

            {/* Background Decorations */}
            <div className="absolute -top-24 -left-20 w-80 h-80 rounded-full bg-purple-300/20 blur-3xl"></div>
            <div className="absolute -bottom-24 -right-20 w-96 h-96 rounded-full bg-violet-300/30 blur-3xl"></div>

            <div className="absolute top-10 right-10 w-36 h-36 rounded-full border border-white/20"></div>
            <div className="absolute bottom-10 left-10 w-52 h-52 rounded-full border border-white/20"></div>

            {/* Main Content */}
            <div className="relative z-10 w-full max-w-5xl grid md:grid-cols-2 items-center gap-10">

                {/* Left Content */}
                <div className="text-white text-center md:text-left px-4">

                    <p className="text-purple-200 tracking-[5px] font-semibold mb-5">
                        DISCOVER • EXPLORE • EXPERIENCE
                    </p>

                    <h1 className="text-5xl sm:text-6xl font-extrabold mb-6">
                        Travel<span className="text-purple-300">Vista.</span>
                    </h1>

                    <h2 className="text-3xl font-bold mb-5">
                        Start Your Next Adventure!
                    </h2>

                    <p className="text-purple-100 text-lg leading-relaxed max-w-lg mx-auto md:mx-0">
                        Create your account and discover beautiful destinations,
                        amazing experiences and unforgettable journeys.
                    </p>

                    <div className="mt-8 inline-flex items-center gap-3 bg-white/10 border border-white/20 backdrop-blur-md rounded-full px-6 py-3">
                        <span className="text-2xl">🌍</span>
                        <span className="font-semibold text-purple-100">
                            Explore The World With Us
                        </span>
                    </div>

                </div>

                {/* Registration Card */}
                <div className="w-full max-w-md mx-auto bg-white/15 backdrop-blur-2xl border border-white/30 rounded-[30px] p-8 sm:p-10 shadow-2xl">

                    <div className="text-center mb-7">

                        <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-purple-300 to-violet-500 flex items-center justify-center shadow-lg shadow-purple-950/30">
                            <span className="text-3xl">✈</span>
                        </div>

                        <h2 className="text-3xl font-extrabold text-white">
                            Create Account
                        </h2>

                        <p className="text-purple-100 mt-2 text-sm">
                            Register now and begin your journey
                        </p>

                    </div>

                    <form onSubmit={handleSignup}>

                        <label className="block text-sm font-semibold text-white mb-2">
                            Full Name
                        </label>

                        <input
                            type="text"
                            placeholder="Enter your full name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                            pattern="[A-Za-z ]+"
                            title="Name should contain only letters and spaces"
                            className="w-full bg-white/15 border border-white/30 rounded-xl px-4 py-3 mb-5 text-white placeholder-purple-100 outline-none focus:border-purple-300 focus:ring-4 focus:ring-purple-300/20 transition"
                        />

                        <label className="block text-sm font-semibold text-white mb-2">
                            Email Address
                        </label>

                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="w-full bg-white/15 border border-white/30 rounded-xl px-4 py-3 mb-5 text-white placeholder-purple-100 outline-none focus:border-purple-300 focus:ring-4 focus:ring-purple-300/20 transition"
                        />

                        <label className="block text-sm font-semibold text-white mb-2">
                            Password
                        </label>

                        <div className="relative mb-6">

                            <input
                                type={showPassword ? "text" : "password"}
                                placeholder="Create your password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                className="w-full bg-white/15 border border-white/30 rounded-xl px-4 py-3 pr-12 text-white placeholder-purple-100 outline-none focus:border-purple-300 focus:ring-4 focus:ring-purple-300/20 transition"
                            />

                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-purple-100 hover:text-white transition"
                                aria-label={showPassword ? "Hide password" : "Show password"}
                            >
                                {showPassword ? <FaEyeSlash /> : <FaEye />}
                            </button>

                        </div>

                        <button
                            type="submit"
                            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#c4b5fd] via-[#a78bfa] to-[#8b5cf6] text-[#271344] font-extrabold shadow-lg shadow-purple-950/30 hover:brightness-110 hover:-translate-y-1 transition duration-300"
                        >
                            Create Account →
                        </button>

                    </form>

                    <p className="text-center text-purple-100 text-sm mt-7">
                        Already have an account?
                        <Link
                            to="/login"
                            className="text-white font-bold ml-2 hover:text-purple-200 underline underline-offset-4"
                        >
                            Login
                        </Link>
                    </p>

                </div>

            </div>
        </div>
    );
}

export default Signup;
