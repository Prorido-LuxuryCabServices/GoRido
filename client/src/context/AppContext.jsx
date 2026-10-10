import { createContext, useContext, useEffect, useState } from "react";
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { useNavigate } from "react-router-dom";

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL || "http://localhost:3000";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
    const navigate = useNavigate();
    const currency = import.meta.env.VITE_CURRENCY || "₹";

    const [token, setToken] = useState(() => localStorage.getItem('token') || null);
    const [user, setUser] = useState(null);
    const [isOwner, setIsOwner] = useState(false);
    // Login popup: never auto-shown on load.
    // Opens only when user clicks Login or attempts a protected action (booking, my trips, etc.)
    const [showLogin, setShowLogin] = useState(false);
    
    // Booking flow draft state
    const [pickupDate, setPickupDate] = useState('');
    const [returnDate, setReturnDate] = useState('');
    const [bookingDraft, setBookingDraft] = useState({
        serviceType: 'airport_transfer',
        pickupLocation: 'Dehradun',
        dropLocation: 'Dehradun DED',
        pickupDate: '',
        returnDate: '',
        pickupTime: '10:00 AM',
        passengerCount: 1,
        selectedCarId: null,
        distanceKm: 150,
        packageHours: 8,
        customerName: '',
        customerPhone: '',
        customerEmail: '',
        additionalRequirements: '',
        couponCode: '',
        paymentMethod: 'online'
    });

    const [cars, setCars] = useState([]);
    const [services, setServices] = useState([]);
    const [airports, setAirports] = useState([]);

    // Function to check if user is logged in
    const fetchUser = async () => {
        try {
            const { data } = await axios.get('/api/user/data');
            if (data.success && data.user) {
                setUser(data.user);
                setIsOwner(data.user.role === 'owner' || data.user.role === 'admin');
            } else {
                setUser(null);
                setIsOwner(false);
                localStorage.removeItem('token');
                setToken(null);
                axios.defaults.headers.common['Authorization'] = '';
            }
        } catch (error) {
            console.error("fetchUser error:", error.message);
            setUser(null);
            setIsOwner(false);
            localStorage.removeItem('token');
            setToken(null);
            axios.defaults.headers.common['Authorization'] = '';
        }
    };

    // Function to fetch all cars
    const fetchCars = async () => {
        try {
            const { data } = await axios.get('/api/user/cars');
            if (data.success) {
                setCars(data.cars);
            }
        } catch (error) {
            console.error("fetchCars error:", error.message);
        }
    };

    // Function to fetch all services
    const fetchServices = async () => {
        try {
            const { data } = await axios.get('/api/services');
            if (data.success) {
                setServices(data.services);
            }
        } catch (error) {
            console.error("fetchServices error:", error.message);
        }
    };

    // Function to fetch all database-backed airports & pricing
    const fetchAirports = async () => {
        try {
            const { data } = await axios.get('/api/airports');
            if (data.success) {
                setAirports(data.airports || []);
            }
        } catch (error) {
            console.error("fetchAirports error:", error.message);
        }
    };

    // Dynamic Price Calculator API Call
    const calculateFare = async (fareParams) => {
        try {
            const { data } = await axios.post('/api/pricing/calculate', fareParams);
            return data;
        } catch (error) {
            console.error("calculateFare error:", error);
            return { success: false, message: error.message };
        }
    };

    // Airport Specific Dynamic Fare Calculator
    const calculateAirportFare = async (params) => {
        try {
            const { data } = await axios.post('/api/pricing/calculate-airport', params);
            return data;
        } catch (error) {
            console.error("calculateAirportFare error:", error);
            return { success: false, message: error.message };
        }
    };

    // Validate Promo Coupon API Call
    const validateCoupon = async (code, bookingAmount) => {
        try {
            const { data } = await axios.post('/api/pricing/validate-coupon', { code, bookingAmount });
            return data;
        } catch (error) {
            return { success: false, message: error.message };
        }
    };

    // Function to log out the user
    const logout = () => {
        localStorage.removeItem('token');
        setToken(null);
        setUser(null);
        setIsOwner(false);
        axios.defaults.headers.common['Authorization'] = '';
        toast.success('You have been logged out');
        navigate('/');
    };

    // useEffect to retrieve token from localStorage
    useEffect(() => {
        const storedToken = localStorage.getItem('token');
        if (storedToken) {
            setToken(storedToken);
            axios.defaults.headers.common['Authorization'] = `Bearer ${storedToken}`;
        }
        fetchCars();
        fetchServices();
        fetchAirports();
    }, []);

    // Fetch user profile whenever token changes
    useEffect(() => {
        if (token) {
            fetchUser();
        }
    }, [token]);

    const value = {
        navigate,
        currency,
        axios,
        user,
        setUser,
        token,
        setToken,
        isOwner,
        showLogin,
        setShowLogin,
        cars,
        setCars,
        services,
        fetchCars,
        fetchUser,
        fetchServices,
        airports,
        setAirports,
        fetchAirports,
        pickupDate,
        setPickupDate,
        returnDate,
        setReturnDate,
        bookingDraft,
        setBookingDraft,
        calculateFare,
        calculateAirportFare,
        validateCoupon,
        logout
    };

    return (
        <AppContext.Provider value={value}>
            {children}
        </AppContext.Provider>
    );
};

export const useAppContext = () => {
    return useContext(AppContext);
};