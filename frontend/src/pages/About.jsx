
import React from "react";
import { Link } from "react-router-dom";
import {
    FaGlobeAsia, FaCompass, FaHeart, FaPlane,
    FaArrowRight, FaMapMarkedAlt, FaUmbrellaBeach,
    FaMountain, FaStar, FaSuitcaseRolling
} from "react-icons/fa";

function About() {
    return (
        <div className="bg-[#fffaf3] text-[#29205B] overflow-hidden">

            {/* HERO */}
            <section className="max-w-7xl mx-auto px-6 py-16 md:py-24 grid lg:grid-cols-2 gap-12 items-center">

                <div>
                    <span className="inline-block bg-orange-100 text-orange-600 px-5 py-2 rounded-full text-sm font-bold mb-7">
                        ✦ WELCOME TO TRAVELVISTA
                    </span>

                    <h1 className="text-5xl md:text-7xl font-black leading-tight">
                        Discover.
                        <span className="block text-orange-500">
                            Explore.
                        </span>
                        Experience.
                    </h1>

                    <p className="text-gray-600 text-lg leading-8 mt-7 max-w-lg">
                        Life is short and the world is wide.
                        Explore breathtaking places and create
                        beautiful memories with TravelVista.
                    </p>

                    <div className="flex flex-wrap gap-4 mt-9">
                        <Link to="/" className="bg-orange-500 text-white px-8 py-4 rounded-full font-bold hover:bg-[#29205B] transition">
                            Explore Destinations →
                        </Link>

                        <a href="#our-story" className="border-2 border-[#29205B] px-8 py-4 rounded-full font-bold hover:bg-[#29205B] hover:text-white transition">
                            Our Story
                        </a>
                    </div>

                    <div className="flex gap-8 mt-12">
                        <div>
                            <h3 className="text-3xl font-black text-orange-500">Explore</h3>
                            <p className="text-gray-500 text-sm mt-1">New Places</p>
                        </div>
                        <div>
                            <h3 className="text-3xl font-black text-orange-500">Create</h3>
                            <p className="text-gray-500 text-sm mt-1">New Memories</p>
                        </div>
                    </div>
                </div>

                <div className="relative">
                    <img
                        src="https://images.unsplash.com/photo-1501785888041-af3ef285b470"
                        alt="Beautiful mountain lake"
                        className="w-full h-[480px] object-cover rounded-[40px] shadow-xl"
                    />

                    <div className="absolute -bottom-7 -left-5 md:-left-8 bg-white p-5 rounded-2xl shadow-xl flex items-center gap-4">
                        <div className="bg-orange-100 text-orange-500 p-4 rounded-xl text-2xl">
                            <FaPlane />
                        </div>
                        <div>
                            <h3 className="font-bold">Adventure Awaits</h3>
                            <p className="text-gray-500 text-sm">Your journey starts here</p>
                        </div>
                    </div>

                    <div className="absolute -top-5 -right-4 bg-[#29205B] text-white p-5 rounded-2xl shadow-xl">
                        <FaGlobeAsia className="text-3xl text-orange-400" />
                        <p className="font-bold mt-2">Explore More</p>
                    </div>
                </div>
            </section>

            {/* DESTINATION STRIP */}
            <section className="px-6 py-14 bg-white">
                <div className="max-w-7xl mx-auto">
                    <p className="text-center text-orange-500 font-bold uppercase tracking-[3px] text-sm mb-3">
                        Discover The Beauty
                    </p>
                    <h2 className="text-3xl md:text-4xl font-black text-center mb-10">
                        The World Is Full Of Wonders
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                        <div className="relative rounded-3xl overflow-hidden group">
                            <img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
                                alt="Tropical beach"
                                className="h-72 w-full object-cover group-hover:scale-110 transition duration-500" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                            <h3 className="absolute bottom-6 left-6 text-white text-2xl font-bold">Beautiful Beaches</h3>
                        </div>

                        <div className="relative rounded-3xl overflow-hidden group">
                            <img
                                src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1000"
                                alt="Mountain landscape"
                                className="h-72 w-full object-cover group-hover:scale-110 transition duration-500"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                            <h3 className="absolute bottom-6 left-6 text-white text-2xl font-bold">Amazing Mountains</h3>
                        </div>

                        <div className="relative rounded-3xl overflow-hidden group">
                            <img src="https://images.unsplash.com/photo-1516483638261-f4dbaf036963"
                                alt="Italian coastal village"
                                className="h-72 w-full object-cover group-hover:scale-110 transition duration-500" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                            <h3 className="absolute bottom-6 left-6 text-white text-2xl font-bold">Dream Destinations</h3>
                        </div>
                    </div>
                </div>
            </section>

            {/* OUR STORY */}
            <section id="our-story" className="max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-14 items-center">

                <div>
                    <p className="text-orange-500 font-bold tracking-[3px] uppercase text-sm mb-4">
                        ✦ About TravelVista
                    </p>

                    <h2 className="text-4xl md:text-5xl font-black leading-tight mb-7">
                        Every Journey Has
                        <span className="text-orange-500"> A Beautiful Story.</span>
                    </h2>

                    <p className="text-gray-600 leading-8 mb-5">
                        TravelVista is a travel platform for people who
                        love exploring new places and discovering the
                        beauty of the world.
                    </p>

                    <p className="text-gray-600 leading-8 mb-8">
                        From peaceful beaches to breathtaking mountains,
                        we help you discover destinations and plan
                        memorable journeys.
                    </p>

                    <div className="flex items-center gap-4">
                        <div className="bg-orange-100 text-orange-500 rounded-2xl p-4 text-3xl">
                            <FaHeart />
                        </div>
                        <div>
                            <h3 className="font-bold text-xl">Travel With Passion</h3>
                            <p className="text-gray-500">Discover · Experience · Remember</p>
                        </div>
                    </div>
                </div>

                <img
                    src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e"
                    alt="Beautiful travel landscape"
                    className="w-full h-[430px] object-cover rounded-[35px] shadow-xl"
                />
            </section>

            {/* MISSION AND VISION */}
            <section className="bg-[#f2edff] py-20 px-6">
                <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8">

                    <div className="bg-white rounded-3xl p-10 shadow-sm border-b-4 border-orange-500">
                        <div className="text-4xl text-orange-500 mb-6"><FaCompass /></div>
                        <h2 className="text-3xl font-black mb-5">Our Mission</h2>
                        <p className="text-gray-600 leading-8">
                            To make travel discovery easy and inspiring
                            by helping people explore amazing destinations
                            and plan memorable journeys.
                        </p>
                    </div>

                    <div className="bg-[#29205B] text-white rounded-3xl p-10 shadow-sm border-b-4 border-orange-500">
                        <div className="text-4xl text-orange-400 mb-6"><FaGlobeAsia /></div>
                        <h2 className="text-3xl font-black mb-5">Our Vision</h2>
                        <p className="text-purple-100 leading-8">
                            To inspire everyone to explore the world,
                            discover different cultures and enjoy
                            meaningful travel experiences.
                        </p>
                    </div>
                </div>
            </section>

            {/* WHY CHOOSE US */}
            <section className="max-w-7xl mx-auto px-6 py-24">
                <div className="text-center mb-14">
                    <p className="text-orange-500 uppercase tracking-[3px] font-bold text-sm mb-4">
                        Why TravelVista
                    </p>
                    <h2 className="text-4xl md:text-5xl font-black">
                        Travel With <span className="text-orange-500">Confidence</span>
                    </h2>
                    <p className="text-gray-500 mt-5">
                        Making every journey special and memorable.
                    </p>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
                    {[
                        { icon: <FaMapMarkedAlt />, title: "Amazing Destinations", desc: "Discover beautiful places and explore new destinations." },
                        { icon: <FaUmbrellaBeach />, title: "Unique Experiences", desc: "Find wonderful places for relaxation and adventure." },
                        { icon: <FaSuitcaseRolling />, title: "Easy Booking", desc: "Explore destinations and book your favourite trips." },
                        { icon: <FaHeart />, title: "Beautiful Memories", desc: "Make every journey a special experience." },
                        { icon: <FaMountain />, title: "Adventure Awaits", desc: "Discover mountains, beaches and natural beauty." },
                        { icon: <FaStar />, title: "Travel Inspiration", desc: "Get inspired to plan your next great adventure." }
                    ].map((item, index) => (
                        <div key={index} className="bg-white p-8 rounded-3xl shadow-sm border border-orange-100 hover:shadow-xl hover:-translate-y-2 transition duration-300">
                            <div className="w-16 h-16 rounded-2xl bg-orange-100 text-orange-500 flex items-center justify-center text-3xl">
                                {item.icon}
                            </div>
                            <h3 className="text-xl font-bold mt-6 mb-3">{item.title}</h3>
                            <p className="text-gray-500 leading-7">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* CTA */}
            <section className="px-6 pb-24">
                <div className="max-w-7xl mx-auto rounded-[35px] bg-gradient-to-r from-[#29205B] to-[#51418b] text-white text-center px-6 py-20">
                    <p className="text-orange-300 font-bold tracking-[3px] uppercase text-sm mb-5">
                        Your Next Adventure
                    </p>
                    <h2 className="text-4xl md:text-5xl font-black mb-6">
                        Ready To Explore The World?
                    </h2>
                    <p className="text-purple-100 max-w-xl mx-auto mb-9 leading-7">
                        Find your favourite destination and start
                        creating beautiful travel memories.
                    </p>
                    <Link to="/" className="inline-flex items-center gap-3 bg-orange-500 hover:bg-white hover:text-[#29205B] px-9 py-4 rounded-full font-bold transition">
                        Start Exploring <FaArrowRight />
                    </Link>
                </div>
            </section>

        </div>
    );
}

export default About;
