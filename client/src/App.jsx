import React, { useEffect } from 'react';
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
import ManageCustomers from './pages/owner/ManageCustomers';
import ManageEnquiries from './pages/owner/ManageEnquiries';
import ManagePayments from './pages/owner/ManagePayments';

import Login from './components/Login';
import AIChatBooking from './components/AIChatBooking';
import ScrollToAnchor from './components/ScrollToAnchor';
import { Toaster } from 'react-hot-toast';
import { useAppContext } from './context/AppContext';

const App = () => {
  const { showLogin } = useAppContext();
  const isOwnerPath = useLocation().pathname.startsWith('/owner');

  // Global link handler: Ensure every link opens in a new page/tab
  useEffect(() => {
    const handleGlobalLinkClick = (e) => {
      // Ignore non-primary clicks or modifier keys (they already handle tabs)
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }

      const anchor = e.target.closest('a');
      if (!anchor) return;

      const href = anchor.getAttribute('href');
      // Do not intercept on-page hash anchors (#pricing), javascript:, tel:, mailto:
      if (
        !href ||
        href.startsWith('#') ||
        href.startsWith('javascript:') ||
        href.startsWith('tel:') ||
        href.startsWith('mailto:')
      ) {
        return;
      }

      // Preserve internal owner admin panel sub-tabs navigation
      if (
        window.location.pathname.startsWith('/owner') &&
        (href.startsWith('/owner') || href.startsWith('owner'))
      ) {
        return;
      }

      // Intercept click and open in new window/tab
      e.preventDefault();
      e.stopPropagation();

      const targetUrl = anchor.href;
      window.open(targetUrl, '_blank', 'noopener,noreferrer');
    };

    document.addEventListener('click', handleGlobalLinkClick, true);
    return () => {
      document.removeEventListener('click', handleGlobalLinkClick, true);
    };
  }, []);

  return (
    <>
      <ScrollToAnchor />
      <Toaster position="top-right" />
      {showLogin && <Login />}

      {!isOwnerPath && <Navbar />}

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
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
        <Route path="/faq" element={<Faq />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/owner-access-request" element={<OwnerAccessRequest />} />
        <Route path="/partner" element={<OwnerAccessRequest />} />
        <Route path="/thank-you" element={<ThankYou />} />
        <Route path="/route/:slug" element={<RouteLandingPage />} />

        {/* Legal Pages */}
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms-of-service" element={<TermsOfService />} />
        <Route path="/cancellation-refund" element={<CancellationRefund />} />

        {/* Admin Panel Nested Routes */}
        <Route path="/owner" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="manage-bookings" element={<ManageBookings />} />
          <Route path="manage-cars" element={<ManageCars />} />
          <Route path="add-car" element={<AddCar />} />
          <Route path="manage-services" element={<ManageServices />} />
          <Route path="manage-pricing" element={<ManagePricing />} />
          <Route path="manage-customers" element={<ManageCustomers />} />
          <Route path="manage-enquiries" element={<ManageEnquiries />} />
          <Route path="manage-payments" element={<ManagePayments />} />
        </Route>

        {/* 404 Catch-All */}
        <Route path="*" element={<NotFound />} />
      </Routes>

      {!isOwnerPath && <AIChatBooking />}
      {!isOwnerPath && <Footer />}
    </>
  );
};

export default App;
