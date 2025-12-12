import express from "express";
import mongoose from "mongoose";
import authenticate from "../middleware/AuthValidator.js";
import { reviewSchema } from "../models/DatabaseSchema.js";
import AppError from "../utils/AppError.js";

const Review = mongoose.model("Review", reviewSchema);

const router = express.Router();

// Get all Reviews
router.get("/", async (req, res, next) => {
    try {
        const { expand } = req.query;

        let querry = Review.find();
        if (expand === "true") {
            querry = querry.populate("bar_id", "name").populate("creator_id", "email");
        }

        const review = await querry;
        res.status(200).json(review);
    } catch (error) {
        return next(error);
    }
});
router.get("/:id", async (req, res, next) => {
    try {
        const review = await Review.findById(req.params.id)
        if (review === null)
            return res.status(404).json("Review not found");
        res.status(200).json(review);
    } catch (error) {
        return next(error);
    }
});
// Post review
router.post("/", authenticate, async (req, res, next) => {
    try {
        await Review.init();

        const review = new Review(req.body);
        await review.save();
        res.status(201).json(review);
    } catch (error) {
        return next(error);
    }
});

// Delete Review by ReviewID
router.delete("/:id", authenticate, async (req, res, next) => {
    try {
        const review = await Review.findByIdAndDelete(req.params.id);
        if (!review) {
            return next(new AppError("Review not found", 404));
        }
        res.status(200).json({ message: "Review deleted successfully" });
    } catch (error) {
        return next(error);
    }
});

// Delete all review from the collection 
router.delete("/", async (req, res, next) => {
    try {
        const review = await Review.deleteMany();
        if (!review) {
            return next(new AppError("Review not found", 404));
        }
        res.status(200).json({ message: "Successfully deleted all reviews" });
    } catch (error) {
        return next(error);
    }
});

// Update Review Description by ReviewID
router.patch("/:id", authenticate, async (req, res, next) => {
    try {
        await Review.init();

        const review = await Review.findByIdAndUpdate(req.params.id, {
            description: req.body.description,
        });
        if (!review) {
            return next(new AppError("Review not found", 404));
        }
        review.description = (req.body.description || review.description);
        res.status(200).json(review);
    } catch (error) {
        return next(error);
    }
});

export default router;
