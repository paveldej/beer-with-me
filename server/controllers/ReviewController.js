import express from 'express';
import mongoose, { mongo } from 'mongoose';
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

// Get all Reviews
router.get('/', async (req, res) => {
    try {
        const review = await Review.find();
        res.json(review);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get all Reviews of a specific bar
//not working
router.get('/bar_id', async (req, res) => {
    try {
        const review = await Review.findOne({bar_id});
        res.json(review);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get a review post by ID
router.post('/', async (req, res) => {
    try {
        const review = new Review(req.body);
        await review.save();
        res.status(201).json(review);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Delete a Bar by ID
router.delete('/:id', async (req, res) => {
    try {
        const review = await Review.findByIdAndDelete(req.params.id);
        if (!review) {
            return res.status(404).json({ error: 'Review not found' });
        }
        res.json({ message: 'Review deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});



export default router;