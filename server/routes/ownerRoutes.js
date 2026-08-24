import express from "express";
import {
    addCar,
    changeRoleToOwner,
    deleteCar,
    getDashboardData,
    getOwnerCars,
    toggleCarAvailability,
    updateUserImage,
    getAllCustomers,
    syncGoogleSheetFleet,
    requestOwnerAccess,
    getOwnerRequests,
    approveOwnerRequest,
    rejectOwnerRequest
} from "../controllers/ownerController.js";
import { protect } from "../middleware/auth.js";
import upload from "../middleware/multer.js";

const ownerRouter = express.Router();

// Access Request Routes
ownerRouter.post('/request-access', protect, requestOwnerAccess);
ownerRouter.get('/access-requests', protect, getOwnerRequests);
ownerRouter.post('/approve-access', protect, approveOwnerRequest);
ownerRouter.post('/reject-access', protect, rejectOwnerRequest);

ownerRouter.post('/change-role', protect, changeRoleToOwner);
ownerRouter.post(
    '/add-car',
    upload.fields([
        { name: 'image', maxCount: 1 },
        { name: 'f3qv', maxCount: 1 },
        { name: 'front', maxCount: 1 },
        { name: 'inside', maxCount: 1 },
        { name: 'side', maxCount: 1 },
        { name: 'rear', maxCount: 1 },
    ]),
    protect,
    addCar
);
ownerRouter.get('/cars', protect, getOwnerCars);
ownerRouter.post('/toggle-car', protect, toggleCarAvailability);
ownerRouter.post('/delete-car', protect, deleteCar);
ownerRouter.get('/dashboard', protect, getDashboardData);
ownerRouter.get('/customers', protect, getAllCustomers);
ownerRouter.post('/update-image', upload.single('image'), protect, updateUserImage);
ownerRouter.get('/sync-sheet', syncGoogleSheetFleet);
ownerRouter.post('/sync-sheet', syncGoogleSheetFleet);

export default ownerRouter;

