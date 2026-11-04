import express from "express";
import {
    getCars,
    getUserData,
    getUserProfile,
    updateUserProfile,
    changePassword,
    loginUser,
    registerUser,
    googleAuth,
    sendPasswordResetOtp,
    resetPasswordWithOtp,
    getPublicUserProfile
} from "../controllers/userController.js";
import { updateUserImage } from "../controllers/ownerController.js";
import { protect } from "../middleware/auth.js";
import upload from "../middleware/multer.js";

const userRouter = express.Router();

userRouter.post('/register', registerUser);
userRouter.post('/login', loginUser);
userRouter.post('/google-auth', googleAuth);
userRouter.post('/forgot-password', sendPasswordResetOtp);
userRouter.post('/reset-password', resetPasswordWithOtp);
userRouter.get('/data', protect, getUserData);
userRouter.get('/profile', protect, getUserProfile);
userRouter.put('/profile', protect, updateUserProfile);
userRouter.post('/change-password', protect, changePassword);
userRouter.post('/upload-avatar', protect, upload.single('image'), updateUserImage);
userRouter.get('/cars', getCars);
userRouter.get('/public-profile/:id', getPublicUserProfile);

export default userRouter;