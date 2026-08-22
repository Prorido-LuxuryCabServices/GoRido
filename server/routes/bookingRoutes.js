import express from "express";
import {
    changeBookingStatus,
    checkAvailabilityOfCar,
    createBooking,
    getBookingById,
    getOwnerBookings,
    getUserBookings,
    cancelUserBooking
} from "../controllers/bookingController.js";
import { protect } from "../middleware/auth.js";

const bookingRouter = express.Router();

bookingRouter.post('/check-availability', checkAvailabilityOfCar);
bookingRouter.post('/create', protect, createBooking);
bookingRouter.get('/user', protect, getUserBookings);
bookingRouter.get('/owner', protect, getOwnerBookings);
bookingRouter.post('/change-status', protect, changeBookingStatus);
bookingRouter.post('/cancel', protect, cancelUserBooking);
bookingRouter.get('/:bookingId', protect, getBookingById);

export default bookingRouter;
