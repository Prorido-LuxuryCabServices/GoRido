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
import { assignDriver } from "../controllers/ownerController.js";
import { protect, protectOptional } from "../middleware/auth.js";

const bookingRouter = express.Router();

bookingRouter.post('/check-availability', checkAvailabilityOfCar);
bookingRouter.post('/create', protectOptional, createBooking);
bookingRouter.get('/user', protect, getUserBookings);
bookingRouter.get('/owner', protect, getOwnerBookings);
bookingRouter.post('/change-status', protect, changeBookingStatus);
bookingRouter.post('/assign-driver', protect, assignDriver);
bookingRouter.post('/cancel', protect, cancelUserBooking);
bookingRouter.get('/:bookingId', protectOptional, getBookingById);

export default bookingRouter;
