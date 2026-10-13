import express from "express";
import {
    changeBookingStatus,
    checkAvailabilityOfCar,
    createBooking,
    getBookingById,
    getOwnerBookings,
    getUserBookings,
    cancelUserBooking,
    submitReview,
    modifyBooking,
    getBookedDates,
    downloadInvoice,
    trackBooking
} from "../controllers/bookingController.js";
import { assignDriver, assignVendor, createManualBooking } from "../controllers/ownerController.js";
import { protect, protectOptional, authorizeRoles } from "../middleware/auth.js";

// Admin panel endpoints: logged in AND owner/admin role
const adminOnly = [protect, authorizeRoles("owner", "admin")];

const bookingRouter = express.Router();

bookingRouter.post('/check-availability', checkAvailabilityOfCar);
bookingRouter.post('/create', protectOptional, createBooking);
bookingRouter.post('/track', trackBooking);
bookingRouter.post('/manual-create', adminOnly, createManualBooking);
bookingRouter.get('/user', protect, getUserBookings);
bookingRouter.get('/owner', adminOnly, getOwnerBookings);
bookingRouter.post('/change-status', adminOnly, changeBookingStatus);
bookingRouter.post('/assign-driver', adminOnly, assignDriver);
bookingRouter.post('/assign-vendor', adminOnly, assignVendor);
bookingRouter.post('/cancel', protect, cancelUserBooking);
bookingRouter.post('/review', protect, submitReview);
bookingRouter.post('/modify', protect, modifyBooking);
bookingRouter.get('/booked-dates/:carId', getBookedDates);
bookingRouter.get('/invoice/:bookingId', protectOptional, downloadInvoice);
bookingRouter.get('/:bookingId', protectOptional, getBookingById);

export default bookingRouter;
