
import { useState } from 'react';

import {
    FaArrowRight,
    FaMapMarkerAlt,
    FaCalendarAlt,
    FaSearch,
    FaGlobeAsia,
    FaCompass,
    FaShieldAlt,
    FaHeadset
} from 'react-icons/fa';

function Home() {

    const [destination, setDestination] = useState('');
    const [travelDate, setTravelDate] = useState('');

    const handleSearch = (e) => {
        e.preventDefault();
        console.log('Destination:', destination);
        console.log('Travel Date:', travelDate);
    };

    const features = [
        {
            icon: <FaCompass />,
            title: 'Explore Anywhere',
            description: 'Discover amazing places around the world.'
        },
        {
            icon: <FaShieldAlt />,
            title: 'Safe Travels',
            description: 'Enjoy your journey with complete peace of mind.'
        },
        {
            icon: <FaHeadset />,
            title: '24/7 Support',
            description: 'We are always here to help you.'
        }
    ];

    return (
        <main className="w-full overflow-hidden">

            {/* HERO SECTION */}
            <section
                id="home"
                className="relative w-full min-h-[700px] flex items-center justify-center bg-cover bg-center"
                style={{
                    backgroundImage: "url('https://images.unsplash.com/photo-1470770841072-f978cf4d019e?q=85&w=2000')"
                }}
            >

                <div className="absolute inset-0 bg-gradient-to-r from-[#171333]/85 via-[#29205B]/65 to-[#171333]/55"></div>

                <div className="relative z-10 w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-20">

                    <div className="w-full flex flex-col items-center text-center">

                        {/* BADGE */}
                        <div className="inline-flex items-center justify-center gap-3 w-[280px] h-[48px] px-5 rounded-full bg-white/15 border border-white/30 text-white backdrop-blur-md text-base font-semibold hover:bg-[#E88A38] hover:scale-105 transition-all duration-300 mb-8">
                            <FaGlobeAsia className="text-[#E88A38]" />
                            Your Journey Begins Here
                        </div>

                        {/* HEADING */}
                        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight text-center">
                            Discover The World
                            <span className="block text-[#E88A38] mt-2">
                                Beyond Your Dreams
                            </span>
                        </h1>

                        {/* DESCRIPTION */}
                        <p className="max-w-2xl mx-auto text-gray-200 text-base md:text-lg leading-8 mt-6 text-center">
                            Travel beyond boundaries, explore breathtaking
                            destinations and create memories that last forever.
                            Your next adventure starts with TravelVista.
                        </p>

                        {/* HERO BUTTONS */}
                        <div className="flex flex-wrap justify-center items-center gap-5 mt-10 mb-4">

                            <a
                                href="#destinations"
                                className="group inline-flex items-center justify-center gap-3 w-[230px] h-[58px] px-5 bg-[#E88A38] text-white text-[15px] font-bold rounded-xl shadow-lg hover:bg-white hover:text-[#29205B] hover:-translate-y-1 hover:shadow-xl transition-all duration-300"
                            >
                                Explore Destinations
                                <FaArrowRight className="group-hover:translate-x-2 transition-transform" />
                            </a>

                            <a
                                href="#about"
                                className="inline-flex items-center justify-center w-[190px] h-[58px] px-5 border-2 border-white text-white text-[15px] font-bold rounded-xl hover:bg-white hover:text-[#29205B] hover:-translate-y-1 transition-all duration-300"
                            >
                                Discover More
                            </a>

                        </div>

                        {/* SEARCH BOX */}
                        <form
                            onSubmit={handleSearch}
                            className="w-full max-w-4xl mx-auto mt-12 bg-white rounded-2xl p-3 shadow-2xl hover:shadow-orange-500/30 transition-all duration-300"
                        >

                            <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr_auto] items-center gap-2">

                                {/* DESTINATION */}
                                <div className="flex items-center gap-3 px-4 py-3 border-b md:border-b-0 md:border-r border-gray-200">

                                    <FaMapMarkerAlt className="text-2xl text-[#E88A38] shrink-0" />

                                    <div className="w-full text-left">
                                        <label className="block text-sm font-bold text-[#29205B]">
                                            Destination
                                        </label>

                                        <input
                                            type="text"
                                            value={destination}
                                            onChange={(e) => setDestination(e.target.value)}
                                            placeholder="Where do you want to go?"
                                            className="w-full outline-none text-sm text-gray-600 mt-1"
                                        />
                                    </div>

                                </div>

                                {/* DATE */}
                                <div className="flex items-center gap-3 px-4 py-3">

                                    <FaCalendarAlt className="text-2xl text-[#E88A38] shrink-0" />

                                    <div className="w-full text-left">
                                        <label className="block text-sm font-bold text-[#29205B]">
                                            Travel Date
                                        </label>

                                        <input
                                            type="date"
                                            value={travelDate}
                                            onChange={(e) => setTravelDate(e.target.value)}
                                            className="w-full outline-none text-sm text-gray-500 mt-1"
                                        />
                                    </div>

                                </div>

                                {/* SEARCH BUTTON */}
                                <button
                                    type="submit"
                                    className="flex items-center justify-center gap-3 w-full md:w-[175px] h-[56px] px-5 bg-[#29205B] text-white text-base font-bold rounded-xl hover:bg-[#E88A38] hover:scale-[1.03] transition-all duration-300"
                                >
                                    <FaSearch />
                                    Search
                                    <FaArrowRight />
                                </button>

                            </div>

                        </form>

                        {/* STATISTICS */}
                        <div className="w-full max-w-2xl mx-auto grid grid-cols-3 gap-4 mt-12 text-center">

                            <div className="group">
                                <h2 className="text-3xl md:text-4xl font-extrabold text-[#E88A38] group-hover:scale-110 transition-transform">
                                    50+
                                </h2>
                                <p className="text-sm text-gray-200 mt-2">
                                    Destinations
                                </p>
                            </div>

                            <div className="text-center border-x border-white/30 group">
                                <h2 className="text-3xl md:text-4xl font-extrabold text-[#E88A38] group-hover:scale-110 transition-transform">
                                    100+
                                </h2>
                                <p className="text-sm text-gray-200 mt-2">
                                    Tour Packages
                                </p>
                            </div>

                            <div className="group">
                                <h2 className="text-3xl md:text-4xl font-extrabold text-[#E88A38] group-hover:scale-110 transition-transform">
                                    5K+
                                </h2>
                                <p className="text-sm text-gray-200 mt-2">
                                    Happy Travelers
                                </p>
                            </div>

                        </div>

                    </div>

                </div>

            </section>

            {/* WHY CHOOSE US */}
            <section className="w-full bg-gray-50 !pt-[80px] !pb-20">
                <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
                    {/* SECTION HEADING */}
                    <div className="w-full max-w-2xl mx-auto mb-14 flex flex-col items-center text-center">

                        <span className="text-[#E88A38] font-bold uppercase tracking-widest text-sm">
                            Why Choose TravelVista
                        </span>

                        <h2 className="w-full text-center text-3xl md:text-4xl font-extrabold text-[#29205B] mt-3">
                            Make Your Journey
                            <span className="text-[#E88A38]"> Special</span>
                        </h2>

                        <p className="w-full text-center text-gray-500 mt-4 leading-7">
                            Discover the world with comfort, confidence
                            and unforgettable travel experiences.
                        </p>

                    </div>

                    {/* FEATURE CARDS */}
                    <div
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 justify-items-center w-full"
                        style={{ marginTop: '20px' }}
                    >                        {features.map((feature, index) => (
                        <div
                            key={index}
                            className="group w-full max-w-[420px] bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-3 hover:border-[#E88A38] transition-all duration-500 flex flex-col items-center text-center"
                        >

                            <div className="w-16 h-16 flex items-center justify-center rounded-2xl bg-[#29205B] text-white text-2xl group-hover:bg-[#E88A38] group-hover:rotate-6 group-hover:scale-110 transition-all duration-500">
                                {feature.icon}
                            </div>

                            <h3 className="text-xl font-bold text-[#29205B] mt-6 group-hover:text-[#E88A38] transition-colors">
                                {feature.title}
                            </h3>

                            <p className="text-gray-500 mt-3 leading-7">
                                {feature.description}
                            </p>

                            <a
                                href="#destinations"
                                className="inline-flex items-center justify-center gap-2 mt-6 text-[#E88A38] font-bold text-sm"
                            >
                                Learn More
                                <FaArrowRight className="group-hover:translate-x-2 transition-transform duration-300" />
                            </a>

                        </div>
                    ))}

                    </div>

                </div>

            </section>


            {/* POPULAR DESTINATIONS SECTION */}

            <section className="w-full bg-white py-5">
                <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="text-center mb-14">
                        <span className="text-[#E88A38] font-bold uppercase tracking-widest text-sm">
                            Explore The World
                        </span>

                        <h2 className="text-3xl md:text-4xl font-extrabold text-[#29205B] mt-3">
                            Popular <span className="text-[#E88A38]">Destinations</span>
                        </h2>

                        <p className="text-gray-500 mt-4">
                            Discover amazing places for your next adventure.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">

                        {[
                            {
                                name: "Bali",
                                country: "Indonesia",
                                image: "/images/bali.jpg"
                            },
                            {
                                name: "Paris",
                                country: "France",
                                image: "/images/paris.jpg"
                            },
                            {
                                name: "Switzerland",
                                country: "Europe",
                                image: "/images/switzerland.jpg"
                            },
                            {
                                name: "Dubai",
                                country: "UAE",
                                image: "/images/dubai.jpg"
                            }
                        ].map((place, index) => (
                            <div
                                key={index}
                                className="group rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
                            >
                                <div className="h-72 overflow-hidden">
                                    <img
                                        src={place.image}
                                        alt={place.name}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                </div>

                                <div className="p-5">
                                    <h3 className="text-xl font-bold text-[#29205B]">
                                        {place.name}
                                    </h3>
                                    <p className="text-gray-500 mt-1">
                                        {place.country}
                                    </p>
                                </div>
                            </div>
                        ))}

                    </div>
                </div>
            </section>


            {/* FEATURED TOUR PACKAGES SECTION */}

            <section className="w-full bg-gray-50 py-5">
                <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="text-center mb-14">
                        <span className="text-[#E88A38] font-bold uppercase tracking-widest text-sm">
                            Best Travel Deals
                        </span>

                        <h2 className="text-3xl md:text-4xl font-extrabold text-[#29205B] mt-3">
                            Featured Tour <span className="text-[#E88A38]">Packages</span>
                        </h2>

                        <p className="text-gray-500 mt-4">
                            Choose your perfect holiday package and explore the world.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

                        {[
                            {
                                name: "Maldives Escape",
                                duration: "5 Days / 4 Nights",
                                price: "₹25,000",
                                image: "/images/maldives.jpg"
                            },
                            {
                                name: "Manali Adventure",
                                duration: "4 Days / 3 Nights",
                                price: "₹15,000",
                                image: "/images/manali.jpg"
                            },
                            {
                                name: "Royal Rajasthan",
                                duration: "6 Days / 5 Nights",
                                price: "₹20,000",
                                image: "/images/rajasthan.jpg"
                            }
                        ].map((item, index) => (
                            <div
                                key={index}
                                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group"
                            >
                                <div className="h-64 overflow-hidden">
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                </div>

                                <div className="p-6">
                                    <h3 className="text-xl font-bold text-[#29205B]">
                                        {item.name}
                                    </h3>

                                    <p className="text-gray-500 text-sm mt-3">
                                        {item.duration}
                                    </p>

                                    <div className="flex justify-between items-center mt-6">
                                        <div>
                                            <p className="text-gray-400 text-xs">Starting from</p>
                                            <h4 className="text-2xl font-extrabold text-[#E88A38]">
                                                {item.price}
                                            </h4>
                                        </div>

                                        <button className="bg-[#29205B] text-white px-5 py-3 rounded-full font-semibold hover:bg-[#E88A38] transition-all duration-300">
                                            Book Now
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}

                    </div>
                </div>
            </section>


            {/* SPECIAL OFFERS SECTION */}

            <section className="w-full bg-white py-5">
                <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="text-center mb-14">
                        <span className="text-[#E88A38] font-bold uppercase tracking-widest text-sm">
                            Exclusive Deals
                        </span>

                        <h2 className="text-3xl md:text-4xl font-extrabold text-[#29205B] mt-3">
                            Special <span className="text-[#E88A38]">Offers</span>
                        </h2>

                        <p className="text-gray-500 mt-4">
                            Enjoy amazing discounts on your next holiday.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

                        {[
                            {
                                title: "Summer Holiday",
                                discount: "30% OFF",
                                description: "Enjoy your summer vacation with amazing deals.",
                                image: "/images/summer.png"
                            },
                            {
                                title: "Family Vacation",
                                discount: "25% OFF",
                                description: "Create unforgettable memories with your family.",
                                image: "/images/family.png"
                            },
                            {
                                title: "Honeymoon Special",
                                discount: "20% OFF",
                                description: "Celebrate love with a beautiful romantic getaway.",
                                image: "/images/honeymoon.png"
                            }
                        ].map((offer, index) => (
                            <div
                                key={index}
                                className="group relative h-80 rounded-2xl overflow-hidden shadow-lg"
                            >
                                <img
                                    src={offer.image}
                                    alt={offer.title}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                />

                                <div className="absolute inset-0 bg-gradient-to-t from-[#171333] via-black/30 to-transparent"></div>

                                <div className="absolute top-5 right-5 bg-[#E88A38] text-white px-4 py-2 rounded-full font-bold">
                                    {offer.discount}
                                </div>

                                <div className="absolute bottom-0 left-0 p-6 text-white">
                                    <h3 className="text-2xl font-bold">
                                        {offer.title}
                                    </h3>

                                    <p className="text-gray-200 mt-2 text-sm">
                                        {offer.description}
                                    </p>

                                    <button className="mt-5 px-6 py-3 rounded-full bg-[#E88A38] text-white font-semibold hover:bg-white hover:text-[#29205B] transition-all duration-300">
                                        Explore Offer →
                                    </button>
                                </div>
                            </div>
                        ))}

                    </div>
                </div>
            </section>




        </main>
    );
}

export default Home;
