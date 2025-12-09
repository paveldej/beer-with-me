import "dotenv/config";
import {userSchema} from "../models/DatabaseSchema.js";
import mongoose from "mongoose";
import express from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import authenticate from "../middleware/AuthValidator.js";

import AppError from "../utils/AppError.js";

const UserModel = mongoose.model("User", userSchema);

const AuthRouter = express.Router();

AuthRouter.post('/createSession', async (req, res, next) => {
    try {
        if (!req.body.email || !req.body.password) {
            return next(new AppError("Please provide email and password.", 400));
        }

        const user = await UserModel.findOne({email: req.body.email});
        if (user == null) {
            return next(new AppError("User with this email doesn't exist.", 404));
        }

        const validPassword = await bcrypt.compare(req.body.password, user.password);  

        if (!validPassword) {
            return next(new AppError("Invalid credentials.", 401));
        }

        if (!process.env.JWT_SECRET) {
            console.error("FATAL ERROR: JWT_SECRET is not defined in environment!");
            return next(new AppError("Internal server error.", 500));
        }
        const token = jwt.sign({id: user._id}, process.env.JWT_SECRET, {expiresIn: "1d"}); 

        res.cookie("authToken", token, {
            httpOnly: true,
            secure: false,
            sameSite: "lax",
            maxAge: 24 * 60 * 60 * 1000 //time in ms
        });

        res.status(201).json({
            message: "Logged in successfuly",
            user: {
                name: user.name,
                id: user._id,
                is_admin: user.is_admin
            }
        });
    } catch (error) {
        return next(error);
    }
});

AuthRouter.post("/register", async (req, res, next) => {
    try {
        if (!req.body.email || !req.body.password || !req.body.phone_number || !req.body.name) {
            return next(new AppError("Please provide all the information", 400));
        }

        //change original password with its hash value
        const passwordHash = await bcrypt.hash(
            req.body.password,
            parseInt(process.env.SALT_ROUNDS) || 10
        );
        req.body.password = passwordHash; 
        req.body.is_admin = false;

        const user = new UserModel(req.body);

        await user.save();
        res.status(201).json({
            message: "User was successfully registered",
            user: {
                name: user.name,
                email: user.email
            }
        });
    } catch (error) {
        return next(error);
    }
});

AuthRouter.post("/endSession", (req, res) => {
    res.clearCookie("authToken");
    res.status(201).json({message: "logged out successfully"});
})

AuthRouter.get("/me", authenticate, async (req, res, next) => {
    try {
        const user = await UserModel.findById(req.user.id).select("-password");
        res.status(201).json(user);
    } catch (error) {
        return next(error);
    } 
});

export default AuthRouter;
