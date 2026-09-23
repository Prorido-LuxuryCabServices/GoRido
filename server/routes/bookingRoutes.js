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
    downloadInvoice
} from "../controllers/bookingController.js";
import { assignDriver, assignVendor, createManualBooking } from "../controllers/ownerController.js";
import { protect, protectOptional } from "../middleware/auth.js";

const bookingRouter = express.Router();

bookingRouter.post('/check-availability', checkAvailabilityOfCar);
bookingRouter.post('/create', protectOptional, createBooking);
bookingRouter.post('/manual-create', protect, createManualBooking);
bookingRouter.get('/user', protect, getUserBookings);
bookingRouter.get('/owner', protect, getOwnerBookings);
bookingRouter.post('/change-status', protect, changeBookingStatus);
bookingRouter.post('/assign-driver', protect, assignDriver);
bookingRouter.post('/assign-vendor', protect, assignVendor);
bookingRouter.post('/cancel', protect, cancelUserBooking);
bookingRouter.post('/review', protect, submitReview);
bookingRouter.post('/modify', protect, modifyBooking);
bookingRouter.get('/booked-dates/:carId', getBookedDates);
bookingRouter.get('/invoice/:bookingId', protectOptional, downloadInvoice);
bookingRouter.get('/:bookingId', protectOptional, getBookingById);

export default bookingRouter;
