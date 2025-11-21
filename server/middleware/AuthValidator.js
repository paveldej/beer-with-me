import "dotenv/config";
import jwt from "jsonwebtoken";
import AppError from "../utils/AppError.js";
import globalErrorHandler from "./ErrorHandler.js";

const authenticate = (req, res, next) => {
    try {
        const token = req.cookies.authToken;
        if (!token) {
            return next(new AppError("Unauthorized", 401));
        }

        if (!process.env.JWT_SECRET) {
            console.error("FATAL ERROR: JWT_SECRET is not defined in environment!");
            return next(new AppError("Server configuration error", 500));
        }
        const verified = jwt.verify(token, process.env.JWT_SECRET);
        req.user = verified;

        next();
    } catch (error) {
        return next(error);
    }
};

export default authenticate;
