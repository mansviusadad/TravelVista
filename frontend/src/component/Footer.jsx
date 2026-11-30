
import {
    FaFacebookF,
    FaInstagram,
    FaTwitter,
    FaYoutube,
    FaMapMarkerAlt,
    FaPhoneAlt,
    FaEnvelope,
    FaArrowRight
} from 'react-icons/fa';

function Footer() {
    return (
        <footer className="w-full bg-[#171333] text-white mt-16 pt-20 pb-10 px-4 sm:px-6 md:px-10">

    <div className="max-w-[1500px] mx-auto px-4 md:px-8 lg:px-12">
                {/* FOOTER CONTENT */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-14 lg:gap-16">
                    {/* LOGO AND ABOUT */}
                    <div>
                        <h2 className="text-3xl font-extrabold tracking-wide">
                            Travel<span className="text-[#E88A38]">Vista</span>
                        </h2>

                        <p className="text-gray-300 text-[15px] leading-8 mt-6 max-w-sm">
                            Explore beautiful destinations and discover
                            unforgettable experiences. Make every journey
                            special with TravelVista.
                        </p>

                        {/* SOCIAL ICONS */}
                        <div className="flex items-center gap-3 mt-7">

                            {[FaFacebookF, FaInstagram, FaTwitter, FaYoutube].map((Icon, index) => (
                                <a
                                    key={index}
                                    href="#"
                                    className="w-11 h-11 flex items-center justify-center rounded-full bg-white/10 text-white text-base hover:bg-[#E88A38] hover:scale-110 hover:-translate-y-1 transition-all duration-300"
                                >
                                    <Icon />
                                </a>
                            ))}

                        </div>
                    </div>

                    {/* QUICK LINKS */}
                    <div>
                        <h3 className="text-xl font-bold mb-7 relative inline-block">
                            Quick Links
                            <span className="absolute -bottom-3 left-0 w-10 h-[3px] bg-[#E88A38] rounded-full"></span>
                        </h3>

                        <ul className="space-y-4 text-gray-300 text-[15px]">

                            {[
                                'Home',
                                'About Us',
                                'Destinations',
                                'Packages',
                                'Contact'
                            ].map((item, index) => (
                                <li key={index}>
                                    <a
                                        href={`#${item.toLowerCase().replace(' ', '')}`}
                                        className="inline-flex items-center gap-2 hover:text-[#E88A38] hover:translate-x-2 transition-all duration-300"
                                    >
                                        <FaArrowRight className="text-[#E88A38] text-xs" />
                                        {item}
                                    </a>
                                </li>
                            ))}

                        </ul>
                    </div>

                    {/* OUR SERVICES */}
                    <div>
                        <h3 className="text-xl font-bold mb-7 relative inline-block">
                            Our Services
                            <span className="absolute -bottom-3 left-0 w-10 h-[3px] bg-[#E88A38] rounded-full"></span>
                        </h3>

                        <ul className="space-y-4 text-gray-300 text-[15px]">

                            {[
                                'Flight Booking',
                                'Hotel Booking',
                                'Tour Packages',
                                'Travel Guide',
                                'Trip Planning'
                            ].map((item, index) => (
                                <li
                                    key={index}
                                    className="hover:text-[#E88A38] hover:translate-x-2 transition-all duration-300 cursor-pointer"
                                >
                                    {item}
                                </li>
                            ))}

                        </ul>
                    </div>

                    {/* CONTACT */}
                    <div>
                        <h3 className="text-xl font-bold mb-7 relative inline-block">
                            Contact Us
                            <span className="absolute -bottom-3 left-0 w-10 h-[3px] bg-[#E88A38] rounded-full"></span>
                        </h3>

                        <ul className="space-y-6 text-gray-300 text-[15px]">

                            <li className="flex items-start gap-4">
                                <div className="w-10 h-10 shrink-0 flex items-center justify-center rounded-xl bg-[#E88A38]/15 text-[#E88A38]">
                                    <FaMapMarkerAlt />
                                </div>
                                <span className="leading-7 pt-1">
                                    Junagadh, Gujarat, India
                                </span>
                            </li>

                            <li className="flex items-center gap-4">
                                <div className="w-10 h-10 shrink-0 flex items-center justify-center rounded-xl bg-[#E88A38]/15 text-[#E88A38]">
                                    <FaPhoneAlt />
                                </div>
                                <span>+91 98765 43210</span>
                            </li>

                            <li className="flex items-center gap-4">
                                <div className="w-10 h-10 shrink-0 flex items-center justify-center rounded-xl bg-[#E88A38]/15 text-[#E88A38]">
                                    <FaEnvelope />
                                </div>
                                <span className="break-all">
                                    info@travelvista.com
                                </span>
                            </li>

                        </ul>
                    </div>

                </div>

                {/* NEWSLETTER */}
                <div className="mt-20 mb-16 p-10 md:p-12 rounded-2xl bg-white/5 border border-white/10 flex flex-col lg:flex-row items-center justify-between gap-8">
                    <div className="text-center lg:text-left">
                        <h3 className="text-2xl font-bold">
                            Get Travel Updates!
                        </h3>
                        <p className="text-gray-400 mt-2 text-sm">
                            Subscribe for exciting travel ideas and offers.
                        </p>
                    </div>

                    <form
                        onSubmit={(e) => e.preventDefault()}
                        className="w-full lg:w-auto flex flex-col sm:flex-row gap-3"
                    >
                        <input
                            type="email"
                            placeholder="Enter your email address"
                            className="w-full sm:w-[300px] h-12 px-5 rounded-xl bg-white text-gray-800 outline-none focus:ring-2 focus:ring-[#E88A38]"
                        />

                        <button
                            type="submit"
                            className="h-12 px-7 rounded-xl bg-[#E88A38] text-white font-bold hover:bg-white hover:text-[#29205B] hover:scale-105 transition-all duration-300"
                        >
                            Subscribe
                        </button>
                    </form>

                </div>

                {/* BOTTOM FOOTER */}
                <div className="border-t border-white/15 pt-9 mt-8 flex flex-col md:flex-row justify-between items-center gap-5 text-center">
                    <p className="text-gray-400 text-sm">
                        © 2026 <span className="text-[#E88A38] font-semibold">TravelVista</span>. All Rights Reserved.
                    </p>

                    <p className="text-gray-400 text-sm">
                        Designed with <span className="text-[#E88A38]">♥</span> for Travelers
                    </p>

                </div>

            </div>
        

        </footer >
    );
}

export default Footer;
