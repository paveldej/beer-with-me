import express from "express";
import mongoose from "mongoose";
import authenticate from "../middleware/AuthValidator.js";
import { reviewSchema } from "../models/DatabaseSchema.js";

const Review = mongoose.model("Review", reviewSchema);

const router = express.Router();

// Get all Reviews
router.get("/", async (req, res) => {
    try {
        const review = await Review.find();
        res.json(review);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// reviews to creators relationship, adds creator's name and email to response
router.get("/user/:user_id", async (req, res) => {
    try {
        const reviews = await Review.find({
            creator_id: req.params.user_id,
        }).populate("creator_id", "name email");

        if (reviews.length === 0) {
            return res.status(404).json({ message: "reviews not found for this user" });
        }

        res.json(reviews);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// reviews to bars relationship, add bar name in response
router.get("/bar/:bar_id", async (req, res) => {
    try {
        const reviews = await Review
            .find({ bar_id: req.params.bar_id })
            .populate("bar_id", "name");

        if (reviews.length === 0) {
            return res.status(404).json({ error: "Review not found" });
        }

        res.json(reviews);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Post review
router.post("/", authenticate, async (req, res) => {
    try {
        await Review.init();

        const review = new Review(req.body);
        await review.save();
        res.status(201).json(review);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Delete Review by ReviewID
router.delete("/:id", authenticate, async (req, res) => {
    try {
        const review = await Review.findByIdAndDelete(req.params.id);
        if (!review) {
            return res.status(404).json({ error: "Review not found" });
        }
        res.json({ message: "Review deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Update Review Description by ReviewID
router.patch("/:id", authenticate, async (req, res) => {
    try {
        await Review.init();

        const review = await Review.findByIdAndUpdate(req.params.id, {
            description: req.body.description,
        });
        if (!review) {
            return res.status(404).json({ error: "Review not found" });
        }
        review.description = (req.body.description || review.description);
        res.json(review);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

export default router;
