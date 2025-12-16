import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import authenticate from "../middleware/AuthValidator.js";
import {reviewSchema, userSchema} from "../models/DatabaseSchema.js"; 
import bcrypt from "bcrypt";
import AppError from "../utils/AppError.js";

const UserModel = mongoose.model("User", userSchema); 

const Review = mongoose.model("Review", reviewSchema); 

const UserRouter = express.Router();


UserRouter.get("/",authenticate, async (req, res, next) => {
    try {
        const { email } = req.query;

        const users = email ? await UserModel.find({email: email}) : await UserModel.find();
        res.status(200).json({users: users});
    } catch (error) {
        return next(error);
    }
});

UserRouter.get("/:id",authenticate, async (req, res, next) => {
    try {
        const user = await UserModel.findById(req.params.id);
        console.log(user);
        if (user === null) { // we need to change everywhere where we compare with null
            return next(new AppError("User is not found", 404));
        }
        res.status(200).json({
            name : {
                first_name : user.name.first_name,
                last_name : user.name.last_name 
            },
            _id : user._id,
            email:user.email,
            phone_number : user.phone_number,
            is_admin : user.is_admin
        });
    } catch (error) {
        return next(error);
    }
});

UserRouter.delete("/:id",authenticate, async (req, res, next) => {
    try {
        const user = await UserModel.findByIdAndDelete(req.params.id);
        if (user == null) {
            return next(new AppError("User is not found", 404));
        }
        res.status(200).json({message: "User has been deleted"});
    } catch (error) {
        res.status(500).json({error : "Internal error"});
        return next(error);
    }
});

UserRouter.post("/", async (req, res, next) => {
    try {
        console.log(req.body);
        if (!req.body.email || !req.body.password || !req.body.phone_number || !req.body.name) {
            return next(new AppError("Please provide all the information", 400));
        }

        //change original password with its hash value
        const passwordHash = await bcrypt.hash(
            req.body.password,
            parseInt(process.env.SALT_ROUNDS) || 10
        );
        req.body.password = passwordHash; 
        if (req.body.is_admin === undefined)
            req.body.is_admin = false;

        const user = new UserModel(req.body);

        await user.save();
        res.status(201).json({
            message: "User was successfully registered",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                phone_number: user.phone_number
            }
        });
    } catch (error) {
        return next(error);
    }
});

UserRouter.put("/:id",authenticate, async (req, res, next) => {
    try {
        const user = await UserModel.findByIdAndUpdate(req.params.id, req.body, {new: true});
        if (user == null) {
            return res.status(404).json({"message": "User was not found"});
        }
        res.status(200).json(user)
    } catch (error) {
        return next(error);
    }
});

UserRouter.patch("/:id",authenticate, async (req, res, next) => {
    try {
        const user = await UserModel.findById(req.params.id);
        if (user == null) {
            return next(new AppError("User is not found", 404));
        }
        if (req.body.name) {
            user.name.first_name = (req.body.name.first_name || user.name.first_name);
            user.name.last_name = (req.body.name.last_name || user.name.last_name);
        } 
        user.email = (req.body.email || user.email);
        user.phone_number = (req.body.phone_number || user.phone_number);

        if (req.body.password) {
            //change original password with its hash value
            const passwordHash = await bcrypt.hash(
                req.body.password,
                parseInt(process.env.SALT_ROUNDS) || 10
            );
            user.password = passwordHash;
        }

        await user.save();
        res.status(200).json({message: "user information was updated"});
    } catch (error) {
        return next(error);
    }
});

// get all reviews for a user
UserRouter.get("/:id/reviews",authenticate, async (req, res, next) => {
    try {
        const reviews = await Review.find({
            creator_id: req.params.id,
        }).populate("creator_id", "name email");

        if (reviews.length === 0) {
            return next(new AppError("Reviews not found for this user", 404));
        }

        res.status(200).json(reviews);
    } catch (error) {
        return next(error);
    }
});


// get a specific for a user
UserRouter.get('/:id/reviews/:review_id',authenticate, async (req, res, next) => {
    try {
        const review = await Review.findById(req.params.review_id);
        const user = await UserModel.findById(req.params.id);
        if (review === null || user === null) {
            return next(new AppError("Review is not found", 404));
        }

        res.status(200).json(review);
    } catch (error) {
        return next(error);
    }
});


export default UserRouter;
