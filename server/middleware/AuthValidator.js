import "dotenv/config";
import jwt from "jsonwebtoken";

const authenticate = (req, res, next) => {
    try {
        const token = req.cookies.authToken;
        if (!token) {
            return res.status(401).json({ message: "Unauthorized" });
        }

        if (!process.env.JWT_SECRET) {
            console.error("FATAL ERROR: JWT_SECRET is not defined in environment!");
            return res.status(500).json({ message: "Server Configuration Error" });
        }
        const verified = jwt.verify(token, process.env.JWT_SECRET);
        req.user = verified;

        next();
    } catch (error) {
        return res.status(400).json({ message: "Invalid or expired token" });
    }
};

export default authenticate;
