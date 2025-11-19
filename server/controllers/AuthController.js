import "dotenv/config";
import {userSchema} from "../models/DatabaseSchema.js";
import mongoose from "mongoose";
import express from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

const UserModel = mongoose.model("User", userSchema);

const AuthRouter = express.Router();

AuthRouter.post('/login', async (req, res, next) => {
    try {
        const user = await UserModel.findOne({email: req.body.email});

        if (user == null) {
            return res.status(404).json({message: "User with this email not found"});
        }

        const validPassword = await bcrypt.compare(req.body.password, user.password);  

        if (!validPassword) {
            return res.status(404).json({message: "Invalid credentials"});
        }

        if (!process.env.JWT_SECRET) {
            console.error("FATAL ERROR: JWT_SECRET is not defined in environment!");
            return res.status(500).json({message: "Server Configuration Error"});
        }
        const token = jwt.sign({id: user._id}, process.env.JWT_SECRET, {expiresIn: "1d"}); 

        res.cookie("authToken", token, {
            httponly: true,
            secure: false,
            sameSite: "lax",
            maxAge: 24 * 60 * 60 * 1000 //time in ms
        });

        res.status(201).json({
            message: "Logged in successfuly",
            user: {
                name: user.name,
                id: user._id
            }
        });

    } catch (error) {
        return next(error);
    }

});

AuthRouter.post("/register", async (req, res, next) => {
    try {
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

export default AuthRouter;
