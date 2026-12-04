
import React, { useState } from "react";
import AdminSidebar from "../components/AdminSidebar";
import { FaBars, FaTimes } from "react-icons/fa";

function AdminLayout({ children }) {

    const [sidebarOpen, setSidebarOpen] = useState(false);

    const closeSidebar = () => {
        setSidebarOpen(false);
    };

    return (
        <div className="flex w-full h-screen overflow-hidden bg-[#F4F6FC]">

            {/* MOBILE OVERLAY */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 z-40 bg-black/50 lg:hidden"
                    onClick={closeSidebar}
                />
            )}

            {/* FIXED SIDEBAR */}
            <aside
                className={`
                    fixed top-0 left-0 z-50
                    w-64 h-screen
                    overflow-y-auto overflow-x-hidden
                    bg-white
                    transition-transform duration-300
                    ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
                    lg:translate-x-0
                `}
            >
                <AdminSidebar onClose={closeSidebar} />
            </aside>

            {/* MAIN SECTION */}
            <div className="flex-1 min-w-0 h-screen overflow-y-auto lg:ml-64">

                {/* MOBILE HEADER */}
                <div className="lg:hidden sticky top-0 z-30 flex items-center gap-4 bg-white px-4 py-4 shadow-sm">

                    <button
                        type="button"
                        onClick={() => setSidebarOpen(!sidebarOpen)}
                        className="text-2xl text-[#29205B]"
                        aria-label="Toggle sidebar"
                    >
                        {sidebarOpen ? <FaTimes /> : <FaBars />}
                    </button>

                    <h2 className="text-lg font-bold text-[#29205B]">
                        Admin Dashboard
                    </h2>

                </div>

                {/* DASHBOARD CONTENT */}
                <main className="w-full min-w-0 p-3 sm:p-4 md:p-6">
                    {children}
                </main>

            </div>

        </div>
    );
}

export default AdminLayout;
