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
import { protect, authorizeRoles } from "../middleware/auth.js";
import upload from "../middleware/multer.js";

const ownerRouter = express.Router();

// Access Request Routes (any authenticated user can request)
ownerRouter.post('/request-access', protect, requestOwnerAccess);

// Admin-only Access Approval Routes
ownerRouter.get('/access-requests', protect, authorizeRoles('admin'), getOwnerRequests);
ownerRouter.post('/approve-access', protect, authorizeRoles('admin'), approveOwnerRequest);
ownerRouter.post('/reject-access', protect, authorizeRoles('admin'), rejectOwnerRequest);

ownerRouter.post('/change-role', protect, authorizeRoles('admin'), changeRoleToOwner);

// Owner / Admin Fleet Management Routes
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
    authorizeRoles('owner', 'admin'),
    addCar
);
ownerRouter.get('/cars', protect, authorizeRoles('owner', 'admin'), getOwnerCars);
ownerRouter.post('/toggle-car', protect, authorizeRoles('owner', 'admin'), toggleCarAvailability);
ownerRouter.post('/delete-car', protect, authorizeRoles('owner', 'admin'), deleteCar);
ownerRouter.get('/dashboard', protect, authorizeRoles('owner', 'admin'), getDashboardData);
ownerRouter.get('/customers', protect, authorizeRoles('owner', 'admin'), getAllCustomers);
ownerRouter.post('/update-image', upload.single('image'), protect, updateUserImage);
ownerRouter.get('/sync-sheet', protect, authorizeRoles('owner', 'admin'), syncGoogleSheetFleet);
ownerRouter.post('/sync-sheet', protect, authorizeRoles('owner', 'admin'), syncGoogleSheetFleet);

export default ownerRouter;

