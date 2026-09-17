import React, { useEffect, useState, useCallback } from 'react';
import Navbar from './components/Navbar';
import { Route, Routes, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import Services from './pages/Services';
import Cars from './pages/Cars';
import Booking from './pages/Booking';
import CarDetails from './pages/CarDetails';
import MyBookings from './pages/MyBookings';
import BookingConfirmation from './pages/BookingConfirmation';
import Contact from './pages/Contact';
import About from './pages/About';
import Faq from './pages/Faq';
import Blog from './pages/Blog';
import OwnerAccessRequest from './pages/OwnerAccessRequest';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfService from './pages/TermsOfService';
import CancellationRefund from './pages/CancellationRefund';
import ThankYou from './pages/ThankYou';
import RouteLandingPage from './pages/RouteLandingPage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import AirportTransferPage from './pages/AirportTransferPage';
import OurPresence from './pages/OurPresence';
import BusinessEnquiry from './pages/BusinessEnquiry';
import PartnerWithUs from './pages/PartnerWithUs';
import Influencers from './pages/Influencers';
import Profile from './pages/Profile';
import NotFound from './pages/NotFound';
import Footer from './components/Footer';

// Admin / Owner Pages
import Layout from './pages/owner/Layout';
import Dashboard from './pages/owner/Dashboard';
import AddCar from './pages/owner/AddCar';
import ManageCars from './pages/owner/ManageCars';
import ManageBookings from './pages/owner/ManageBookings';
import ManageServices from './pages/owner/ManageServices';
import ManagePricing from './pages/owner/ManagePricing';
import ManageCoupons from './pages/owner/ManageCoupons';
import ManageBlog from './pages/owner/ManageBlog';
import ManageCustomers from './pages/owner/ManageCustomers';
import ManageEnquiries from './pages/owner/ManageEnquiries';
import ManagePayments from './pages/owner/ManagePayments';
import ManageProfile from './pages/owner/ManageProfile';
import Analytics from './pages/owner/Analytics';

import Login from './components/Login';
import AIChatBooking from './components/AIChatBooking';
import ScrollToAnchor from './components/ScrollToAnchor';
import Preloader from './components/Preloader';
import { Toaster } from 'react-hot-toast';
import { useAppContext } from './context/AppContext';

const App = () => {
  const { showLogin, setShowLogin, token, user } = useAppContext();
  const location = useLocation();
  const isOwnerPath = location.pathname.startsWith('/owner');

  // Show preloader on opening or refreshing the website (root route '/'), not on other routes
  const [isLoading, setIsLoading] = useState(() => {
    try {
      return window.location.pathname === '/' || window.location.pathname === '';
    } catch {
      return false;
    }
  });

  const handlePreloaderFinish = useCallback(() => {
    setIsLoading(false);
  }, []);

  // Hard safety: Preloader can never block the screen for more than 2.5 seconds
  useEffect(() => {
    if (isLoading) {
      const timer = setTimeout(() => {
        setIsLoading(false);
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [isLoading]);

  const isLoggedIn = Boolean(token || user || localStorage.getItem('token'));

  useEffect(() => {
    if (isLoading) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isLoading]);

  return (
    <>
      {isLoading && <Preloader onFinish={handlePreloaderFinish} />}

      <div className="relative w-full max-w-full overflow-x-hidden min-h-screen">
        <ScrollToAnchor />
        <Toaster position="top-right" />
        {showLogin && !isLoggedIn && <Login />}

        {!isOwnerPath && <Navbar />}

        <div className={!isOwnerPath ? "pt-[52px] sm:pt-[58px] lg:pt-[62px]" : ""}>
          <Routes>
            {/* Core Public Pages */}
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/:serviceSlug" element={<ServiceDetailPage />} />
            <Route path="/airports" element={<AirportTransferPage />} />
            <Route path="/airport-cabs" element={<AirportTransferPage />} />
            <Route path="/our-presence" element={<OurPresence />} />
            <Route path="/presence" element={<OurPresence />} />
            <Route path="/cities" element={<OurPresence />} />
            <Route path="/cars" element={<Cars />} />
            <Route path="/fleet" element={<Cars />} />
            <Route path="/booking" element={<Booking />} />
            <Route path="/car-details/:id" element={<CarDetails />} />
            <Route path="/booking-confirmation/:bookingId" element={<BookingConfirmation />} />
            <Route path="/my-bookings" element={<MyBookings />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/business-enquiry" element={<BusinessEnquiry />} />
            <Route path="/corporate-enquiry" element={<BusinessEnquiry />} />
            <Route path="/attach-cab" element={<PartnerWithUs />} />
            <Route path="/partner-with-us" element={<PartnerWithUs />} />
            <Route path="/partner" element={<PartnerWithUs />} />
            <Route path="/influencer-program" element={<Influencers />} />
            <Route path="/about" element={<About />} />
            <Route path="/faq" element={<Faq />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/owner-access-request" element={<OwnerAccessRequest />} />
            <Route path="/thank-you" element={<ThankYou />} />
            <Route path="/route/:slug" element={<RouteLandingPage />} />

            {/* Legal Pages */}
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms-of-service" element={<TermsOfService />} />
            <Route path="/cancellation-refund" element={<CancellationRefund />} />

            {/* Admin Panel Nested Routes */}
            <Route path="/owner" element={<Layout />}>
              <Route index element={<Dashboard />} />
              <Route path="analytics" element={<Analytics />} />
              <Route path="manage-bookings" element={<ManageBookings />} />
              <Route path="manage-cars" element={<ManageCars />} />
              <Route path="add-car" element={<AddCar />} />
              <Route path="manage-services" element={<ManageServices />} />
              <Route path="manage-pricing" element={<ManagePricing />} />
              <Route path="manage-coupons" element={<ManageCoupons />} />
              <Route path="manage-blog" element={<ManageBlog />} />
              <Route path="manage-customers" element={<ManageCustomers />} />
              <Route path="manage-enquiries" element={<ManageEnquiries />} />
              <Route path="manage-payments" element={<ManagePayments />} />
              <Route path="profile" element={<ManageProfile />} />
            </Route>

            {/* 404 Catch-All */}
            <Route path="*" element={<NotFound />} />
          </Routes>

        {!isOwnerPath && <AIChatBooking />}
        {!isOwnerPath && <Footer />}
        </div>
      </div>
    </>
  );
};

export default App;
