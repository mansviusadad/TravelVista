
import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import {
    FaPlane,
    FaEnvelope,
    FaPhoneAlt,
    FaFacebookF,
    FaInstagram,
    FaBars,
    FaTimes,
    FaArrowRight,
    FaSearch
} from 'react-icons/fa';

function Navbar() {

    const [menuOpen, setMenuOpen] = useState(false);
    const [search, setSearch] = useState('');

    // Get User From Current Tab Session
    const [user, setUser] = useState(() => {
        return JSON.parse(sessionStorage.getItem("user") || "null");
    });

    const navigate = useNavigate();

    // Update User After Login / Logout
    useEffect(() => {

        const updateUser = () => {
            setUser(JSON.parse(sessionStorage.getItem("user") || "null"));
        };

        window.addEventListener("userLogin", updateUser);
        window.addEventListener("userLogout", updateUser);

        return () => {
            window.removeEventListener("userLogin", updateUser);
            window.removeEventListener("userLogout", updateUser);
        };

    }, []);

    // Check User Role
    const isClient = user?.role === "user";

    // Logout Function
    const handleLogout = () => {

        sessionStorage.removeItem("user");
        sessionStorage.removeItem("token");

        setUser(null);
        setMenuOpen(false);

        window.dispatchEvent(new Event("userLogout"));

        alert("Logout Successful!");

        navigate("/", { replace: true });
    };

    // Navbar Links
    const links = [
        { name: 'Home', to: '/' },
        { name: 'About Us', to: '/about' },
        { name: 'Destinations', to: '/destinations' },
        { name: 'Packages', to: '/packages' },
        { name: 'Contact', to: '/contact' }
    ];

    // Search Function
    const handleSearch = (e) => {
        e.preventDefault();
        console.log('Search:', search);
    };

    // Render Links
    const renderLink = (link, mobile = false) => {

        const className = mobile
            ? "text-center font-semibold text-gray-700 hover:text-[#E88A38] transition"
            : "relative whitespace-nowrap text-sm font-semibold text-gray-700 hover:text-[#E88A38] transition group";

        return (
            <Link
                key={link.name}
                to={link.to}
                onClick={() => setMenuOpen(false)}
                className={className}
            >
                {link.name}

                {!mobile && (
                    <span className="absolute left-0 -bottom-2 w-0 h-0.5 bg-[#E88A38] group-hover:w-full transition-all duration-300"></span>
                )}
            </Link>
        );
    };

    return (
        <header className="w-full sticky top-0 z-50">

            {/* TOP BAR */}
            <div className="hidden md:block bg-[#29205B] text-white py-2">

                <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">

                    <div className="flex items-center gap-7 text-xs">

                        <span className="flex items-center gap-2">
                            <FaEnvelope className="text-[#E88A38]" />
                            hello@travelvista.com
                        </span>

                        <span className="flex items-center gap-2">
                            <FaPhoneAlt className="text-[#E88A38]" />
                            +91 98765 43210
                        </span>

                    </div>

                    <div className="flex items-center gap-5">

                        <FaFacebookF className="cursor-pointer hover:text-[#E88A38]" />

                        <FaInstagram className="cursor-pointer hover:text-[#E88A38]" />

                        <span className="text-xs text-purple-200">
                            Explore the World 🌍
                        </span>

                    </div>

                </div>
            </div>

            {/* MAIN NAVBAR */}
            <nav className="bg-white shadow-md">

                <div className="w-full px-5 lg:px-8">

                    <div className="flex items-center justify-between w-full min-h-20 gap-4">

                        {/* LOGO */}
                        <Link
                            to="/"
                            onClick={() => setMenuOpen(false)}
                            className="flex items-center gap-3 shrink-0"
                        >

                            <div className="bg-[#29205B] text-white p-3 rounded-xl">
                                <FaPlane className="text-2xl" />
                            </div>

                            <div>

                                <h1 className="text-2xl font-extrabold text-[#29205B]">
                                    Travel<span className="text-[#E88A38]">Vista</span>
                                </h1>

                                <p className="text-[9px] tracking-[3px] text-gray-500 font-semibold">
                                    DISCOVER YOUR WORLD
                                </p>

                            </div>

                        </Link>

                        {/* DESKTOP MENU */}
                        <div className="hidden xl:flex items-center justify-center gap-7">

                            {links.map((link) => renderLink(link))}

                            {/* USER LINKS */}
                            {isClient && (
                                <>
                                    <Link
                                        to="/booking-history"
                                        className="relative whitespace-nowrap text-sm font-semibold text-gray-700 hover:text-[#E88A38] transition group"
                                    >
                                        Booking History

                                        <span className="absolute left-0 -bottom-2 w-0 h-0.5 bg-[#E88A38] group-hover:w-full transition-all duration-300"></span>
                                    </Link>

                                    <Link
                                        to="/review"
                                        className="relative whitespace-nowrap text-sm font-semibold text-gray-700 hover:text-[#E88A38] transition"
                                    >
                                        Review
                                    </Link>
                                </>
                            )}

                        </div>

                        {/* SEARCH + LOGIN / LOGOUT */}
                        <div className="hidden xl:flex items-center justify-self-end gap-3">

                            {/* SEARCH */}
                            <form
                                onSubmit={handleSearch}
                                className="flex items-center w-40 h-11 px-3 bg-gray-50 border border-gray-200 rounded-xl focus-within:border-[#E88A38]"
                            >

                                <FaSearch className="text-gray-400 text-sm shrink-0" />

                                <input
                                    type="search"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    placeholder="Search..."
                                    className="w-full min-w-0 ml-2 bg-transparent outline-none text-sm"
                                />

                            </form>

                            {/* USER LOGIN */}
                            {isClient ? (

                                <div className="flex items-center gap-3">

                                    <span className="whitespace-nowrap font-semibold text-[#29205B]">
                                        Hi, {user.name}
                                    </span>

                                    <button
                                        onClick={handleLogout}
                                        className="px-5 h-11 rounded-xl bg-[#29205B] text-white font-semibold hover:bg-[#E88A38] transition"
                                    >
                                        Logout
                                    </button>

                                </div>

                            ) : (

                                /* ADMIN / GUEST */
                                <>
                                    <Link
                                        to="/login"
                                        className="w-[105px] h-11 flex items-center justify-center rounded-xl border-2 border-[#29205B] text-[#29205B] font-semibold text-sm hover:bg-[#29205B] hover:text-white transition-all duration-300"
                                    >
                                        Login
                                    </Link>

                                    <Link
                                        to="/signup"
                                        className="w-[115px] h-11 flex items-center justify-center gap-2 rounded-xl bg-[#E88A38] text-white font-semibold text-sm hover:bg-[#29205B] transition-all duration-300"
                                    >
                                        Register
                                        <FaArrowRight className="text-xs" />
                                    </Link>
                                </>

                            )}

                        </div>

                        {/* MOBILE TOGGLE */}
                        <button
                            type="button"
                            className="xl:hidden ml-auto shrink-0 flex items-center justify-center text-2xl text-[#29205B] p-2"
                            onClick={() => setMenuOpen(!menuOpen)}
                            aria-label="Toggle navigation"
                            aria-expanded={menuOpen}
                        >
                            {menuOpen ? <FaTimes /> : <FaBars />}
                        </button>

                    </div>

                    {/* MOBILE MENU */}
                    {menuOpen && (

                        <div className="xl:hidden border-t border-gray-200 py-6">

                            <div className="flex flex-col items-center gap-5">

                                {/* MOBILE SEARCH */}
                                <form
                                    onSubmit={handleSearch}
                                    className="flex items-center w-full max-w-sm h-12 px-4 bg-gray-50 border border-gray-200 rounded-xl"
                                >

                                    <FaSearch className="text-gray-400" />

                                    <input
                                        type="search"
                                        value={search}
                                        onChange={(e) => setSearch(e.target.value)}
                                        placeholder="Search destinations..."
                                        className="w-full ml-3 bg-transparent outline-none text-sm"
                                    />

                                </form>

                                {/* NAVIGATION LINKS */}
                                {links.map((link) => renderLink(link, true))}

                                {/* USER LINKS */}
                                {isClient && (
                                    <>
                                        <Link
                                            to="/booking-history"
                                            onClick={() => setMenuOpen(false)}
                                            className="text-center font-semibold text-gray-700 hover:text-[#E88A38] transition"
                                        >
                                            Booking History
                                        </Link>

                                        <Link
                                            to="/review"
                                            onClick={() => setMenuOpen(false)}
                                            className="text-center font-semibold text-gray-700 hover:text-[#E88A38] transition"
                                        >
                                            Review
                                        </Link>
                                    </>
                                )}

                                {/* USER GREETING + LOGOUT */}
                                {isClient ? (

                                    <>
                                        <p className="font-semibold text-[#29205B]">
                                            Welcome, {user.name}
                                        </p>

                                        <button
                                            onClick={handleLogout}
                                            className="w-[150px] h-11 rounded-xl bg-[#29205B] text-white font-semibold hover:bg-[#E88A38] transition"
                                        >
                                            Logout
                                        </button>
                                    </>

                                ) : (

                                    /* ADMIN / GUEST */
                                    <>
                                        <Link
                                            to="/login"
                                            onClick={() => setMenuOpen(false)}
                                            className="w-[150px] h-11 flex items-center justify-center rounded-xl border-2 border-[#29205B] text-[#29205B] font-semibold hover:bg-[#29205B] hover:text-white transition"
                                        >
                                            Login
                                        </Link>

                                        <Link
                                            to="/signup"
                                            onClick={() => setMenuOpen(false)}
                                            className="w-[150px] h-11 flex items-center justify-center gap-2 rounded-xl bg-[#E88A38] text-white font-semibold hover:bg-[#29205B] transition"
                                        >
                                            Register
                                            <FaArrowRight className="text-xs" />
                                        </Link>
                                    </>
                                )}

                            </div>

                        </div>

                    )}

                </div>

            </nav>

        </header>
    );
}

export default Navbar;
