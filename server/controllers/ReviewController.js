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
        res.status(200).json(review);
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
        res.status(200).json({ message: "Review deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Delete all review from the collection 
router.delete("/", async (req, res) => {
    try {
        const review = await Review.deleteMany();
        if (!review) {
            return res.status(404).json({ error: "Review not found" });
        }
        res.status(200).json({ message: "Successfully deleted all reviews" });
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
        res.status(200).json(review);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

export default router;
