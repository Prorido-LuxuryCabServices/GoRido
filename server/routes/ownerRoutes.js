import express from "express";
import {
    addCar,
    updateCar,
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
    rejectOwnerRequest,
    getVendors,
    addVendor,
    updateVendor,
    deleteVendor,
    toggleVendorWhitelist,
    bulkImportVendors,
    toggleCustomerWhitelist,
    addCustomer,
    bulkImportCustomers
} from "../controllers/ownerController.js";
import { protect, authorizeRoles } from "../middleware/auth.js";
import upload from "../middleware/multer.js";
import { crmStatus } from "../services/crmSync.js";

const ownerRouter = express.Router();

// Vendor Management Routes (ADM-01, ADM-02)
ownerRouter.get('/vendors', protect, authorizeRoles('owner', 'admin'), getVendors);
ownerRouter.post('/vendors/add', protect, authorizeRoles('owner', 'admin'), addVendor);
ownerRouter.post('/vendors/update', protect, authorizeRoles('owner', 'admin'), updateVendor);
ownerRouter.post('/vendors/delete', protect, authorizeRoles('owner', 'admin'), deleteVendor);
ownerRouter.post('/vendors/toggle-whitelist', protect, authorizeRoles('owner', 'admin'), toggleVendorWhitelist);
ownerRouter.post('/vendors/bulk-import', protect, authorizeRoles('owner', 'admin'), bulkImportVendors);
ownerRouter.post('/customers/toggle-whitelist', protect, authorizeRoles('owner', 'admin'), toggleCustomerWhitelist);
ownerRouter.post('/customers/add', protect, authorizeRoles('owner', 'admin'), addCustomer);
ownerRouter.post('/customers/bulk-import', protect, authorizeRoles('owner', 'admin'), bulkImportCustomers);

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
ownerRouter.post(
    '/update-car',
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
    updateCar
);
ownerRouter.get('/cars', protect, authorizeRoles('owner', 'admin'), getOwnerCars);
// Whether the CRM connector has credentials (no secrets are returned)
ownerRouter.get('/crm-status', protect, authorizeRoles('owner', 'admin'), (req, res) => res.json({ success: true, ...crmStatus() }));
ownerRouter.post('/toggle-car', protect, authorizeRoles('owner', 'admin'), toggleCarAvailability);
ownerRouter.post('/delete-car', protect, authorizeRoles('owner', 'admin'), deleteCar);
ownerRouter.get('/dashboard', protect, authorizeRoles('owner', 'admin'), getDashboardData);
ownerRouter.get('/customers', protect, authorizeRoles('owner', 'admin'), getAllCustomers);
ownerRouter.post('/update-image', upload.single('image'), protect, updateUserImage);
ownerRouter.get('/sync-sheet', protect, authorizeRoles('owner', 'admin'), syncGoogleSheetFleet);
ownerRouter.post('/sync-sheet', protect, authorizeRoles('owner', 'admin'), syncGoogleSheetFleet);

export default ownerRouter;

