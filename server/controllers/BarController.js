import express from 'express';
import mongoose from 'mongoose';
import { barSchema, reviewSchema} from '../models/DatabaseSchema.js';
import authenticate from '../middleware/AuthValidator.js';
const Bar = mongoose.model('Bar',barSchema)
const Review = mongoose.model('Review',reviewSchema)

const router = express.Router();

// Create a new Bar
router.post('/', authenticate, async (req, res) => {
    try {
        const bar = new Bar(req.body);
        await bar.save();
        res.status(201).json(bar);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Create a new review for a specific bar 
router.post('/:id/reviews', async (req, res) => {
    try {
        const review = new Review(req.body);
        await review.save();
        res.status(201).json(review);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});


//update a bar by id
router.put('/:id', authenticate, async (req, res) => {
    try {
        const bar = await Bar.findByIdAndUpdate(req.params.id, req.body, { new: true });
        console.log(bar);
        if (!bar) {
            return res.status(404).json({ error: 'Bar not found' });
        }
        res.status(200).json(bar);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});
// Get all Bars
router.get('/', async (req, res) => {
    try {
        const bars = await Bar.find();
        res.status(200).json(bars);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});
// Get a Bar by ID
router.get('/:id', async (req, res) => {
    try {
        var bar = await Bar.findById(req.params.id);
        if (!bar) {
            return res.status(404).json({ error: 'Bar not found' });
        }
        bar.set('_links', {
            self: {href: `/bars/${req.params.id}`},
            update: {href: `/bars/${req.params.id}`, method: "PUT"},
            delete: {href: `/bars/${req.params.id}`, method: "DELETE"},
            reviews: {href: `/bars/${req.params.id}/reviews`, method: "GET"},
            createBar: {href: `/bars/`, method: "POST"},
            allBars: {href: `/bars/`, method: "GET"}
        }, { strict: false })
        res.status(200).json(bar);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});
// Delete a Bar by ID
router.delete('/:id', authenticate, async (req, res) => {
    try {
        const bar = await Bar.findByIdAndDelete(req.params.id);
        if (!bar) {
            return res.status(404).json({ error: 'Bar not found' });
        }
        res.status(200).json({ message: 'Bar deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Delete all Bars from the collection
router.delete('/', async (req, res) => {
    try {
        const bar = await Bar.deleteMany();
        if (!bar) {
            return res.status(404).json({ error: 'Bar not found' });
        }
        res.status(200).json({ message: 'Successfull deleted all bars' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Delete a review for a given bar by ID
router.delete('/:id/reviews/:review_id', async (req, res) => {
    try {
        const bar = await Bar.deleteOne(req.params.review_id);
        if (!bar) {
            return res.status(404).json({ error: 'Review not found' });
        }
        res.status(200).json({ message: 'Review deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


router.get("/:id/reviews", async (req, res) => {
    try {
        const reviews = await Review
            .find({ bar_id: req.params.id})
            .populate("bar_id", "name");

        if (reviews.length === 0) {
            return res.status(404).json({ error: "Review not found" });
        }

        res.status(200).json(reviews);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


export default router;
