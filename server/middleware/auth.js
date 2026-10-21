import jwt from "jsonwebtoken";
import User from "../models/User.js";

export const protect = async (req, res, next) => {
    const authHeader = req.headers.authorization;

    // Expect header: "Bearer <token>"
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ success: false, message: "not authorized" });
    }

    const token = authHeader.split(' ')[1]; // extract the raw JWT

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        if (!decoded) {
            return res.status(401).json({ success: false, message: "not authorized" });
        }

        const userId = (typeof decoded === 'object' && decoded !== null) ? (decoded.id || decoded._id || decoded) : decoded;
        const user = await User.findById(userId).select("-password");

        if (!user) {
            return res.status(401).json({ success: false, message: "not authorized - user not found" });
        }

        req.user = user;
        next();
    } catch (error) {
        return res.status(401).json({ success: false, message: "not authorized" });
    }
};

export const protectOptional = async (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        req.user = null;
        return next();
    }

    const token = authHeader.split(' ')[1];
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        if (decoded) {
            const userId = (typeof decoded === 'object' && decoded !== null) ? (decoded.id || decoded._id || decoded) : decoded;
            const user = await User.findById(userId).select("-password");
            req.user = user || null;
        } else {
            req.user = null;
        }
    } catch (error) {
        req.user = null;
    }
    next();
};

export const authorizeRoles = (...roles) => {
    return (req, res, next) => {
        if (!req.user || !roles.includes(req.user.role)) {
            return res.status(403).json({
                success: false,
                message: `Access denied. Role '${req.user?.role || 'guest'}' is not authorized.`
            });
        }
        next();
    };
};