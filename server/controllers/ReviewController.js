import express from 'express';
import mongoose from 'mongoose';
import { reviewSchema } from '../models/DatabaseSchema.js';
const Review = mongoose.model('Review', reviewSchema)
const router = express.Router();

// Get a review post by ID
router.get('/:id', async (req, res) => {
    try {
        const review = await Review.findById(req.params.id);
        if (!review) {
            return res.status(404).json({ error: 'Review not found' });
        }
        res.json(review);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

export default router;