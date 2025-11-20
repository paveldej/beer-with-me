import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import authenticate from "../middleware/AuthValidator.js";
import {reviewSchema, userSchema} from "../models/DatabaseSchema.js"; 
import bcrypt from "bcrypt";


const UserModel = mongoose.model("User", userSchema); 

const Review = mongoose.model("Review", reviewSchema); 

const UserRouter = express.Router();

UserRouter.use(authenticate);

UserRouter.get("/", async (req, res, next) => {
    try {
        const users = await UserModel.find();
        res.status(200).json({users: users});
    } catch (error) {
        res.status(500).json({error : "Internal error"});
        return next(error);
    }
});

UserRouter.get("/:id", async (req, res, next) => {
    try {
        const user = await UserModel.findById(req.params.id);
        if (user == null) {
            return res.status(404).json({message: "User is not found"});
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
        res.status(500).json({error : "Internal error"});
        return next(error);
    }
});

UserRouter.delete("/:id", async (req, res, next) => {
    try {
        const user = await UserModel.findByIdAndDelete(req.params.id);
        if (user == null) {
            return res.status(404).json({message: "User is not found"});
        }
        res.status(200).json({message: "User has been deleted"});
    } catch (error) {
        res.status(500).json({error : "Internal error"});
        return next(error);
    }
});

UserRouter.post('/', async (req, res, next) => {
    try {
        //change original password with its hash value
        const passwordHash = await bcrypt.hash(
            req.body.password,
            parseInt(process.env.SALT_ROUNDS) || 10
        );
        req.body.password = passwordHash; 

        const user = new UserModel(req.body);
        
        await user.save();
        res.status(201).json({
            message: "User was created",
            user: {
                name: user.name,
                email: user.email,
                _id: user._id,
                phone_number:user.phone_number
            }
        });
    } catch (error) {
        res.status(500).json({error : "Internal error"});
        return next(error);
    }
});

UserRouter.put("/:id", async (req, res, next) => {
    try {
        const user = await UserModel.findByIdAndUpdate(req.params.id, req.body, {new: true});
        if (user == null) {
            return res.status(404).json({"message": "User was not found"});
        }
        res.status(200).json(user)
    } catch (error) {
        res.status(500).json({error : "Internal error"});
        return next(error);
    }
});

UserRouter.patch("/:id", async (req, res, next) => {
    try {
        const user = await UserModel.findById(req.params.id);
        if (user == null) {
            return res.status(404).json({"message": "User was not found"});
        }
        if (req.body.name) {
            user.name.first_name = (req.body.name.first_name || user.name.first_name);
            user.name.last_name = (req.body.name.last_name || user.name.last_name);
        } 
        user.email = (req.body.email || user.email);
        user.phone_number = (req.body.phone_number || user.phone_number);

        await user.save();
        res.status(200).json({message: "user information was updated"});
    } catch (error) {
        res.status(500).json({error : "Internal error"});
        return next(error);
    }
});

// get all reviews for a user
UserRouter.get("/:id/reviews", async (req, res) => {
    try {
        const reviews = await Review.find({
            creator_id: req.params.id,
        }).populate("creator_id", "name email");

        if (reviews.length === 0) {
            return res.status(404).json({ message: "reviews not found for this user" });
        }

        res.status(200).json(reviews);
    } catch (error) {
        res.status(500).json({error : "Internal error"});
        return error;
    }
});


// get all reviews for a user
UserRouter.get("/:id/reviews/:review_id", async (req, res) => {
    try {
        const reviews = await Review.find({
            creator_id: req.params.id,
            _id: req.params.review_id
        }).populate("creator_id", "name email");

        if (reviews.length === 0) {
            return res.status(404).json({ message: "reviews not found for this user" });
        }

        res.status(200).json(reviews);
    } catch (error) {
        res.status(500).json({error : "Internal error"});
        return error;
    }
});



export default UserRouter;
