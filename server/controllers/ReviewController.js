import express from 'express';
import mongoose, { mongo, Mongoose } from 'mongoose';
import { barSchema, reviewSchema, userSchema } from '../models/DatabaseSchema.js';
const Review = mongoose.model('Review', reviewSchema)
const Bar = mongoose.model('Bar', barSchema)
const User = mongoose.model('User', userSchema)
const router = express.Router();


// Get all Reviews
router.get('/', async (req, res) => {
    try {
        const review = await Review.find();
        res.json(review);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get all reviews by Creator ID
// does not work yet
router.get(':user_id/reviews', async (req, res) => {
    try {
        const review = await Review
            .find({creator_id: req.params.user_id})
            .populate('creator_id');
        if (!review) {
            return res.status(404).json({ error: 'No reviews for this user were found' });
            //TODO: distinguish between not finding the user and not findig their posts
        }
        res.json(review.find());
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get all Reviews by BarID
router.get(':bar_id/reviews', async (req, res) => {
    try {
         
        const review = await Review
            .find({bar_id: req.params.bar_id})
            .populate('bar_id');
        if (!review) {
            return res.status(404).json({ error: 'Review not found' });
        }
        res.json(review.find());
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Post review
router.post('/', async (req, res) => {
    try {
        const review = new Review(req.body);
        await review.save();
        res.status(201).json(review);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Delete Review by ReviewID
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

// Update Review Description by ReviewID
router.patch('/:id', async (req, res) => {
    try {
        const review = await Review.findByIdAndUpdate(req.params.id,
            {
                description: req.body.description
            }
        );
        if (!review) {
            return res.status(404).json({ error: 'Review not found' });
        }
        review.description 
        res.json({ message: 'Review updated successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

export default router;