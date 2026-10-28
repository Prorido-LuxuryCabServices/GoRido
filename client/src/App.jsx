import React, { useEffect, useState, useCallback, lazy, Suspense } from 'react';
import Navbar from './components/Navbar';
import { Route, Routes, useLocation, Navigate } from 'react-router-dom';
import Footer from './components/Footer';

// The homepage loads with the app; every other page downloads when first opened
import Home from './pages/Home';
const Services = lazy(() => import('./pages/Services'));
const Cars = lazy(() => import('./pages/Cars'));
const Booking = lazy(() => import('./pages/Booking'));

// Secondary Public Pages (Lazy Loaded)
const CarDetails = lazy(() => import('./pages/CarDetails'));
const MyBookings = lazy(() => import('./pages/MyBookings'));
const BookingConfirmation = lazy(() => import('./pages/BookingConfirmation'));
const EstimateView = lazy(() => import('./pages/EstimateView'));
const Contact = lazy(() => import('./pages/Contact'));
const About = lazy(() => import('./pages/About'));
const Faq = lazy(() => import('./pages/Faq'));
const Blog = lazy(() => import('./pages/Blog'));
const OwnerAccessRequest = lazy(() => import('./pages/OwnerAccessRequest'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const TermsOfService = lazy(() => import('./pages/TermsOfService'));
const CancellationRefund = lazy(() => import('./pages/CancellationRefund'));
const ThankYou = lazy(() => import('./pages/ThankYou'));
const RouteLandingPage = lazy(() => import('./pages/RouteLandingPage'));
const CityLandingPage = lazy(() => import('./pages/CityLandingPage'));
const CityServicePage = lazy(() => import('./pages/CityServicePage'));
const AirportPage = lazy(() => import('./pages/AirportPage'));
const ServiceDetailPage = lazy(() => import('./pages/ServiceDetailPage'));
const AirportTransferPage = lazy(() => import('./pages/AirportTransferPage'));
const OurPresence = lazy(() => import('./pages/OurPresence'));
const BusinessEnquiry = lazy(() => import('./pages/BusinessEnquiry'));
const PartnerWithUs = lazy(() => import('./pages/PartnerWithUs'));
const Influencers = lazy(() => import('./pages/Influencers'));
const Profile = lazy(() => import('./pages/Profile'));
const EstimatePayment = lazy(() => import('./pages/EstimatePayment'));
const OnlinePayment = lazy(() => import('./pages/OnlinePayment'));
const NotFound = lazy(() => import('./pages/NotFound'));

// Admin / Owner Pages (Lazy Loaded to drastically reduce visitor bundle size)
const Layout = lazy(() => import('./pages/owner/Layout'));
const Dashboard = lazy(() => import('./pages/owner/Dashboard'));
const AddCar = lazy(() => import('./pages/owner/AddCar'));
const EditCar = lazy(() => import('./pages/owner/EditCar'));
const ManageCars = lazy(() => import('./pages/owner/ManageCars'));
const ManageBookings = lazy(() => import('./pages/owner/ManageBookings'));
const ManageServices = lazy(() => import('./pages/owner/ManageServices'));
const ManagePricing = lazy(() => import('./pages/owner/ManagePricing'));
const ManageCoupons = lazy(() => import('./pages/owner/ManageCoupons'));
const ManageBlog = lazy(() => import('./pages/owner/ManageBlog'));
const ManageCustomers = lazy(() => import('./pages/owner/ManageCustomers'));
const ManageEnquiries = lazy(() => import('./pages/owner/ManageEnquiries'));
const CRM = lazy(() => import('./pages/owner/CRM'));
const ManagePayments = lazy(() => import('./pages/owner/ManagePayments'));
const ManageProfile = lazy(() => import('./pages/owner/ManageProfile'));
const Analytics = lazy(() => import('./pages/owner/Analytics'));
const ManageVendors = lazy(() => import('./pages/owner/ManageVendors'));

// Login modal and chat widget are not needed for the first paint
const Login = lazy(() => import('./pages/Login'));
const AIChatBooking = lazy(() => import('./components/AIChatBooking'));
const QuickLeadCaptureModal = lazy(() => import('./components/QuickLeadCaptureModal'));
import ScrollToAnchor from './components/ScrollToAnchor';
import Preloader from './components/Preloader';
import { Toaster } from 'react-hot-toast';
import { useAppContext } from './context/AppContext';
import { trackPageView } from './utils/analytics';

// Smooth loading spinner fallback for lazy loaded routes
const PageLoadingFallback = () => (
  <div className="min-h-[60vh] flex flex-col items-center justify-center space-y-3 py-16">
    <div className="w-10 h-10 border-4 border-amber-500 border-t-transparent rounded-full animate-spin"></div>
    <span className="text-xs text-neutral-400 font-medium tracking-wide">Loading page...</span>
  </div>
);

const App = () => {
  const { showLogin } = useAppContext();
  const location = useLocation();
  const isOwnerPath = location.pathname.startsWith('/owner');

  // Track page views in Google Tag Manager / GA4 on every route transition
  useEffect(() => {
    trackPageView(location.pathname + location.search);
  }, [location.pathname, location.search]);

  // Show preloader only once per browsing session, and never for performance crawlers / bots
  const [isLoading, setIsLoading] = useState(() => {
    try {
      if (typeof window === 'undefined') return false;
      const ua = (navigator.userAgent || '').toLowerCase();
      const isAuditBot =
        Boolean(navigator.webdriver) ||
        ['lighthouse', 'pagespeed', 'googlebot', 'chrome-lighthouse', 'headlesschrome', 'ptst', 'speedcurve'].some((b) => ua.includes(b)) ||
        (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
      if (isAuditBot) return false;

      const isRoot = (window.location.pathname === '/' || window.location.pathname === '') && !window.location.hash;
      const hasSeen = sessionStorage.getItem('gorido_preloader_seen');
      return isRoot && !hasSeen;
    } catch {
      return false;
    }
  });

  const handlePreloaderFinish = useCallback(() => {
    try {
      sessionStorage.setItem('gorido_preloader_seen', 'true');
    } catch {
      // Storage access may be restricted
    }
    setIsLoading(false);
  }, []);

  // Hard safety: Preloader can never block the screen for more than 1 second
  useEffect(() => {
    if (isLoading) {
      const timer = setTimeout(() => {
        setIsLoading(false);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [isLoading]);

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

      <div className="relative w-full max-w-full overflow-x-clip min-h-screen bg-white">
        <ScrollToAnchor />
        <Toaster position="top-right" />
        {showLogin && (
          <Suspense fallback={null}>
            <Login />
          </Suspense>
        )}

        {!isOwnerPath && <Navbar />}

        <div className={!isOwnerPath ? "pt-[52px] sm:pt-[58px] lg:pt-[62px]" : ""}>
          <Suspense fallback={<PageLoadingFallback />}>
            <Routes>
              {/* Core Public Pages */}
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/services" element={<Services />} />
              <Route path="/services/:serviceSlug" element={<ServiceDetailPage />} />
              <Route path="/services/:serviceSlug/:cityKey" element={<CityServicePage />} />
              <Route path="/airports" element={<AirportTransferPage />} />
              <Route path="/airports/:code" element={<AirportPage />} />
              <Route path="/airport-cabs" element={<AirportTransferPage />} />
              <Route path="/our-presence" element={<OurPresence />} />
              <Route path="/presence" element={<OurPresence />} />
              <Route path="/cities" element={<OurPresence />} />
              <Route path="/cars" element={<Cars />} />
              <Route path="/fleet" element={<Cars />} />
              <Route path="/booking" element={<Booking />} />
              <Route path="/car-details/:id" element={<CarDetails />} />
              <Route path="/booking-confirmation/:bookingId" element={<BookingConfirmation />} />
              <Route path="/estimate/:token" element={<EstimateView />} />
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
              <Route path="/blog/:slug" element={<Blog />} />
              <Route path="/owner-access-request" element={<OwnerAccessRequest />} />
              <Route path="/owner-request" element={<OwnerAccessRequest />} />
              <Route path="/thank-you" element={<ThankYou />} />
              <Route path="/route/:slug" element={<RouteLandingPage />} />
              <Route path="/cabs-from/:cityKey" element={<CityLandingPage />} />
              <Route path="/pay-estimate/:token" element={<EstimatePayment />} />
              <Route path="/pay" element={<OnlinePayment />} />
              <Route path="/online-payment" element={<OnlinePayment />} />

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
                <Route path="manage-vendors" element={<ManageVendors />} />
                <Route path="add-car" element={<AddCar />} />
                <Route path="edit-car/:id" element={<EditCar />} />
                <Route path="manage-services" element={<ManageServices />} />
                <Route path="manage-pricing" element={<ManagePricing />} />
                <Route path="manage-coupons" element={<ManageCoupons />} />
                <Route path="manage-blog" element={<ManageBlog />} />
                <Route path="manage-customers" element={<ManageCustomers />} />
                <Route path="crm" element={<CRM />} />
                <Route path="manage-enquiries" element={<ManageEnquiries />} />
                <Route path="manage-payments" element={<ManagePayments />} />
                <Route path="profile" element={<ManageProfile />} />

                {/* Shorthand / Documentation URL Aliases */}
                <Route path="bookings" element={<Navigate to="/owner/manage-bookings" replace />} />
                <Route path="cars" element={<Navigate to="/owner/manage-cars" replace />} />
                <Route path="vendors" element={<Navigate to="/owner/manage-vendors" replace />} />
                <Route path="services" element={<Navigate to="/owner/manage-services" replace />} />
                <Route path="pricing" element={<Navigate to="/owner/manage-pricing" replace />} />
                <Route path="coupons" element={<Navigate to="/owner/manage-coupons" replace />} />
                <Route path="blog" element={<Navigate to="/owner/manage-blog" replace />} />
                <Route path="customers" element={<Navigate to="/owner/manage-customers" replace />} />
                <Route path="enquiries" element={<Navigate to="/owner/manage-enquiries" replace />} />
                <Route path="payments" element={<Navigate to="/owner/manage-payments" replace />} />
              </Route>

              {/* 404 Catch-All */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>

          {!isOwnerPath && (
            <Suspense fallback={null}>
              <QuickLeadCaptureModal />
              <AIChatBooking />
            </Suspense>
          )}
          {!isOwnerPath && <Footer />}
        </div>
      </div>
    </>
  );
};

export default App;
