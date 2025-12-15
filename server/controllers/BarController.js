import express from 'express';
import mongoose from 'mongoose';
import { barSchema, reviewSchema} from '../models/DatabaseSchema.js';
import authenticate from '../middleware/AuthValidator.js';
import AppError from '../utils/AppError.js';
const Bar = mongoose.model('Bar',barSchema)
const Review = mongoose.model('Review',reviewSchema)

const router = express.Router();

router.get("/closest", async (req, res, next) => {
    try {
        await Bar.init()
        const lat = parseFloat(req.query.lat)
        const lng = parseFloat(req.query.lng)
        console.log(lat)
        console.log(lng)
        let maxDist
        if (req.query.maxDist) {
            maxDist = parseInt(req.query.maxDist)
        } else {
            maxDist = 5000
        }

        const bars = await Bar.aggregate([
            {
                $geoNear: {
                    near: { 
                        type: "Point", 
                        coordinates: [lng, lat]
                    },
                    distanceField: "distance",
                    maxDistance: maxDist,
                    spherical: true,
                    distanceMultiplier: 0.001
                }
            }
        ]);

        res.status(200).json(bars);
    } catch (error) {
        return next(error);
    }
});

// Create a new Bar
router.post('/', authenticate, async (req, res, next) => {
    try {
        const bar = new Bar(req.body);
        await bar.save();
        res.status(201).json(bar);
    } catch (error) {
        return next(error);
    }
});

// Create a new review for a specific bar 
router.post('/:id/reviews', authenticate, async (req, res, next) => {
    try {
        const review = new Review(req.body);
        await review.save();
        res.status(201).json(review);
    } catch (error) {
        return next(error);
    }
});

//update a bar by id
router.put('/:id', authenticate, async (req, res, next) => {
    try {
        const bar = await Bar.findByIdAndUpdate(req.params.id, req.body, { new: true });
        console.log(bar);
        if (!bar) {
            return next(new AppError("Bar not found", 404));
        }
        res.status(200).json(bar);
    } catch (error) {
        return next(error);
    }
});

// Get all Bars with pagination and filtering by name, and distance 
router.get('/', async (req, res, next) => {
    try {
        let bars;
        let query = {};
        const name = req.query.name;
        const page = parseInt(req.query.page) || 1; // default 1 pages
        const limit = parseInt(req.query.limit) || 10; // defaut 10 per page
        const skip = (page - 1) * limit;
        const distance = parseInt(req.query.distance) * 1000;
        const latitude = parseFloat(req.query.lat);
        const longitude = parseFloat(req.query.lng);

        const filter = {};

        if (name) {
            // the options 'i' means that its case insensitive
            query.name = { $regex: name , $options: 'i'};
            filter.name = query.name;

        } 

        if (distance && latitude && longitude) {
            const radiusInRadians = distance / 6378100;

            filter.location = {
                $geoWithin: {
                    $centerSphere: [ [ longitude, latitude ], radiusInRadians ]
                }
            };
        }

        if (distance && latitude && longitude) {
            bars = await Bar.aggregate([
                {
                    $geoNear: {
                        near: { 
                            type: "Point", 
                            coordinates: [longitude, latitude]
                        },
                        distanceField: "distance",
                        maxDistance: distance,
                        spherical: true,
                        distanceMultiplier: 0.001
                    }
                },
                { $match: query },
                { $sort : { distance : 1} },
                { $skip: skip },
                { $limit: limit }
            ]);
        } else {
            bars =  await Bar.aggregate([
                { $match: query },
                { $skip: skip },
                { $limit: limit }
            ])
        } 

        const totalItems = await Bar.countDocuments(filter);
        const totalPages = Math.ceil(totalItems / limit)
        res.status(200).json({
            data: bars,
            meta: {
                totalItems: totalItems,
                totalPages: totalPages,
                currentPage: parseInt(page) > totalPages ? totalPages : parseInt(page),
                itemsPerPage: parseInt(limit),
            },
        });
    } catch (error) {
        return next(error);
    }
});

// Get a Bar by ID
router.get('/:id', async (req, res, next) => {
    try {
        var bar = await Bar.findById(req.params.id);
        if (!bar) {
            return next(new AppError("Bar not found", 404));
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
        return next(error);
    }
});

// Delete a Bar by ID
router.delete('/:id', authenticate, async (req, res,next) => {
    try {
        const bar = await Bar.findByIdAndDelete(req.params.id);
        if (!bar) {
            return next(new AppError("Bar not found", 404));
        }
        res.status(200).json({ message: 'Bar deleted successfully' });
    } catch (error) {
        return next(error);
    }
});

// Delete all Bars from the collection
router.delete('/', authenticate, async (req, res, next) => {
    try {
        const bar = await Bar.deleteMany();
        if (!bar) {
            return next(new AppError("Bar not found", 404));
        }
        res.status(200).json({ message: 'Successfull deleted all bars' });
    } catch (error) {
        return next(error);
    }
});

// Delete a review for a given bar by ID
router.delete('/:id/reviews/:review_id', authenticate, async (req, res, next) => {
    try {
        const bar = await Review.findByIdAndDelete(req.params.review_id);
        //const bar = await Bar.deleteOne(req.params.review_id);
        if (!bar) {
            return next(new AppError("Review not found", 404));
        }
        res.status(200).json({ message: 'Review deleted successfully' });
    } catch (error) {
        return next(error);
    }
});

// Get reviews associated with specific bar
router.get("/:id/reviews", async (req, res, next) => {
    try {
        const reviews = await Review
            .find({ bar_id: req.params.id})
            .populate("bar_id", "name")
            .populate("creator_id", "name");
        if (reviews.length === 0) {
            return next(new AppError("Review not found", 404));
        }

        res.status(200).json(reviews);
    } catch (error) {
        return next(error);
    }
});

export default router;
