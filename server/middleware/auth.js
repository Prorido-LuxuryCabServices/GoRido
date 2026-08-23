import jwt from "jsonwebtoken";
import User from "../models/User.js";

export const protect = async (req, res, next) => {
    const token = req.headers.authorization;
    if (!token) {
        return res.json({ success: false, message: "not authorized" });
    }
    try {
        // Use jwt.verify (not decode) to validate signature & expiry
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        if (!decoded) {
            return res.json({ success: false, message: "not authorized" });
        }

        const user = await User.findById(decoded).select("-password");

        // Guard: if user no longer exists in DB, block the request
        if (!user) {
            return res.json({ success: false, message: "not authorized - user not found" });
        }

        req.user = user;
        next();
    } catch (error) {
        return res.json({ success: false, message: "not authorized" });
    }
};