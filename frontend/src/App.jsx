
import './App.css';
import {
    BrowserRouter,
    Routes,
    Route,
    useLocation,
    Navigate
} from 'react-router-dom';

import Navbar from './component/Navbar';
import Home from './pages/Home';
import Destination from './pages/Destination';
import DestinationDetails from './pages/DestinationDetails';
import Booking from './pages/Booking';
import BookingHistory from './pages/BookingHistory';
import Signup from './pages/Signup';
import Login from './pages/Login';
import Footer from './component/Footer';
import About from './pages/About';
import Packages from './pages/Packages';
import Contact from './pages/Contact';

import AdminDashboard from "./Admin/pages/AdminDashboard";
import AdminDestinations from "./Admin/pages/AdminDestinations";
import AdminPackages from "./Admin/pages/AdminPackages";
import AdminBookings from "./Admin/pages/AdminBookings";
import AdminUsers from "./Admin/pages/AdminUsers";
import Review from "./pages/Review";
import AdminReviews from "./Admin/pages/AdminReviews";
import AdminContacts from "./Admin/pages/AdminContacts";

// Protect All Admin Routes
function ProtectedAdminRoute({ children }) {

    const token = sessionStorage.getItem("adminToken");

    if (!token) {
        return <Navigate to="/login" replace />;
    }

    return children;
}

function Layout() {

    const location = useLocation();

    const hideLayout =
        location.pathname === "/login" ||
        location.pathname === "/signup" ||
        location.pathname.startsWith("/admin");

    return (
        <>
            {!hideLayout && <Navbar />}

            <Routes>

                {/* User Side */}
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/destinations" element={<Destination />} />
                <Route path="/destination/:id" element={<DestinationDetails />} />
                <Route path="/packages" element={<Packages />} />

                <Route path="/booking/destination/:id" element={<Booking />} />
                <Route path="/booking/package/:id" element={<Booking />} />

                <Route path="/booking-history" element={<BookingHistory />} />
                <Route path="/review" element={<Review />} />
                <Route path="/contact" element={<Contact />} />

                {/* Same Login Page */}
                <Route path="/login" element={<Login />} />
                <Route path="/admin/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />

                {/* Protected Admin Routes */}
                <Route
                    path="/admin/dashboard"
                    element={
                        <ProtectedAdminRoute>
                            <AdminDashboard />
                        </ProtectedAdminRoute>
                    }
                />

                <Route
                    path="/admin/destinations"
                    element={
                        <ProtectedAdminRoute>
                            <AdminDestinations />
                        </ProtectedAdminRoute>
                    }
                />

                <Route
                    path="/admin/packages"
                    element={
                        <ProtectedAdminRoute>
                            <AdminPackages />
                        </ProtectedAdminRoute>
                    }
                />

                <Route
                    path="/admin/bookings"
                    element={
                        <ProtectedAdminRoute>
                            <AdminBookings />
                        </ProtectedAdminRoute>
                    }
                />

                <Route
                    path="/admin/users"
                    element={
                        <ProtectedAdminRoute>
                            <AdminUsers />
                        </ProtectedAdminRoute>
                    }
                />

                <Route
                    path="/admin/reviews"
                    element={
                        <ProtectedAdminRoute>
                            <AdminReviews />
                        </ProtectedAdminRoute>
                    }
                />

                <Route
                    path="/admin/contacts"
                    element={
                        <ProtectedAdminRoute>
                            <AdminContacts />
                       </ProtectedAdminRoute>
                    }
                />

                {/* Unknown Admin URL */}
                <Route
                    path="/admin/*"
                    element={<Navigate to="/login" replace />}
                />

            </Routes>

            {!hideLayout && <Footer />}
        </>
    );
}

function App() {
    return (
        <BrowserRouter>
            <Layout />
        </BrowserRouter>
    );
}

export default App;
