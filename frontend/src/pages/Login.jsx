
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { FaEye, FaEyeSlash, FaPlane } from "react-icons/fa";
import API_URL from "../config/api";

function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();

        try {

            const response = await fetch(
                `${API_URL}/api/users/login`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        email,
                        password
                    })
                }
            );

            const data = await response.json();

            if (response.ok) {

                // Check User Data
                if (!data.user || !data.token) {
                    alert("Invalid server response!");
                    return;
                }

                // ADMIN LOGIN
                if (data.user.role === "admin") {

                    // Clear previous user session
                    localStorage.removeItem("user");
                    localStorage.removeItem("token");

                    sessionStorage.setItem(
                        "adminToken",
                        data.token
                    );

                    sessionStorage.setItem(
                        "adminUser",
                        JSON.stringify(data.user)
                    );

                    alert("Admin Login Successful!");

                    setEmail("");
                    setPassword("");

                    navigate("/admin/dashboard", {
                        replace: true
                    });

                }

                // NORMAL USER LOGIN
                else if (data.user.role === "user") {

                    // Clear previous admin session
                    sessionStorage.removeItem("adminToken");
                    sessionStorage.removeItem("adminUser");

                    // Store User Login Data in Session Storage
                    sessionStorage.setItem(
                        "token",
                        data.token
                    );

                    sessionStorage.setItem(
                        "user",
                        JSON.stringify(data.user)
                    );

                    // Update Navbar
                    window.dispatchEvent(
                        new Event("userLogin")
                    );

                    alert("User Login Successful!");

                    setEmail("");
                    setPassword("");

                    navigate("/", {
                        replace: true
                    });

                }

                else {
                    alert("Invalid User Role!");
                }

            }

            else if (
                response.status === 404 &&
                data.code === "USER_NOT_REGISTERED"
            ) {

                alert("Please Register First!");

                setEmail("");
                setPassword("");

                navigate("/signup", {
                    replace: true
                });

            }

            else {

                alert(
                    data.message || "Invalid Email or Password"
                );

            }

        }

        catch (error) {

            console.log("Login Error:", error);

            alert("Unable to connect to server");

        }

    };

    return (

        <div className="relative min-h-screen w-full overflow-hidden">

            {/* BACKGROUND VIDEO */}
            <video
                autoPlay
                loop
                muted
                playsInline
                className="absolute inset-0 h-full w-full object-cover"
            >

                <source
                    src="https://videos.pexels.com/video-files/33840061/14360993_3840_2160_30fps.mp4"
                    type="video/mp4"
                />

            </video>

            {/* BACKGROUND OVERLAY */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#172d70]/90 via-[#343d83]/65 to-[#a27ac0]/70"></div>

            {/* MAIN CONTENT */}
            <div className="relative z-10 grid min-h-screen grid-cols-1 items-center gap-8 px-6 py-10 md:grid-cols-2 md:px-14 lg:px-20">

                {/* LEFT CONTENT */}
                <div className="flex flex-col justify-center text-white">

                    <div className="mb-8 h-36 w-36 rounded-full border border-white/20"></div>

                    <p className="mb-7 text-center text-sm font-bold tracking-[5px] text-purple-200 md:text-left md:text-lg">
                        DISCOVER • EXPLORE • EXPERIENCE
                    </p>

                    <h1 className="mb-6 text-5xl font-extrabold md:text-6xl lg:text-7xl">
                        Travel<span className="text-purple-300">Vista.</span>
                    </h1>

                    <h2 className="mb-5 text-2xl font-bold md:text-3xl">
                        The World Is Waiting For You!
                    </h2>

                    <p className="max-w-xl text-lg leading-8 text-white">
                        Discover breathtaking destinations, explore new
                        cultures and create unforgettable memories with
                        every journey.
                    </p>

                    <div className="mt-9 flex w-fit items-center gap-4 rounded-full border border-white/30 bg-white/10 px-7 py-4 font-bold backdrop-blur-md">

                        <FaPlane className="text-2xl" />

                        Your Journey, Your Story

                    </div>

                </div>

                {/* RIGHT LOGIN FORM */}
                <div className="flex justify-center md:justify-end">

                    <div className="w-full max-w-[480px] rounded-[30px] border border-white/30 bg-white/30 p-8 shadow-2xl backdrop-blur-xl md:p-11">

                        {/* PLANE ICON */}
                        <div className="mb-6 flex justify-center">

                            <div className="flex h-[68px] w-[68px] items-center justify-center rounded-2xl bg-gradient-to-br from-purple-300 to-purple-600 text-3xl text-black shadow-lg">

                                <FaPlane />

                            </div>

                        </div>

                        <h2 className="text-center text-3xl font-extrabold text-white">
                            Welcome Back!
                        </h2>

                        <p className="mb-9 mt-2 text-center text-white/90">
                            Login to continue your adventure
                        </p>

                        <form onSubmit={handleLogin}>

                            {/* EMAIL */}
                            <label className="mb-2 block font-bold text-white">
                                Email Address
                            </label>

                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Enter your email"
                                required
                                className="mb-5 w-full rounded-xl border border-white/30 bg-white/15 px-4 py-4 text-white placeholder-white/80 outline-none focus:border-purple-200"
                            />

                            {/* PASSWORD */}
                            <label className="mb-2 block font-bold text-white">
                                Password
                            </label>

                            <div className="relative mb-8">

                                <input
                                    type={showPassword ? "text" : "password"}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Enter your password"
                                    required
                                    className="w-full rounded-xl border border-white/30 bg-white/15 px-4 py-4 pr-12 text-white placeholder-white/80 outline-none focus:border-purple-200"
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-white"
                                >

                                    {showPassword ? (
                                        <FaEyeSlash />
                                    ) : (
                                        <FaEye />
                                    )}

                                </button>

                            </div>

                            {/* LOGIN BUTTON */}
                            <button
                                type="submit"
                                className="w-full rounded-xl bg-gradient-to-r from-purple-300 to-purple-600 py-4 text-lg font-extrabold text-[#211547] shadow-lg transition duration-300 hover:scale-[1.02]"
                            >
                                Login Now →
                            </button>

                        </form>

                        {/* SIGNUP LINK */}
                        <p className="mt-8 text-center text-white">

                            Don't have an account?{" "}

                            <Link
                                to="/signup"
                                className="font-bold underline underline-offset-4"
                            >
                                Sign Up
                            </Link>

                        </p>

                    </div>

                </div>

            </div>

        </div>

    );
}

export default Login;
