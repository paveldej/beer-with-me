import express from "express";
import mongoose from "mongoose";
import { beerWithMeSchema } from "../models/DatabaseSchema.js";
import authenticate from "../middleware/AuthValidator.js";
import AppError from "../utils/AppError.js";

const BeerWithMe = mongoose.model("Post", beerWithMeSchema);
const router = express.Router();

// Create a new beerWithMePost
router.post("/", authenticate, async (req, res, next) => {
    try {
        //wait for index to load up
        await BeerWithMe.init();

        const newBeerWithMe = new BeerWithMe(req.body);
        await newBeerWithMe.save();
        res.status(201).json(newBeerWithMe);
    } catch (error) {
        return next(error);
    }
});

//update a beerWithMe by id
router.patch("/:id", authenticate, async (req, res, next) => {
    try {
        const beer = await BeerWithMe.findById(req.params.id);
        if (!beer) {
            return next(new AppError("beerWithMe not found", 404));
        }

        const updates = req.body;
        for (let key in updates) {
            if (key == "subscribers") {
                if (!updates[key]) continue;
                if (!Array.isArray(beer.subscribers)) {
                    beer.subscribers = [];
                }
                if (Array.isArray(updates[key])) {
                    updates[key].forEach((sub) => {
                        if (!beer.subscribers.includes(sub)) {
                            beer.subscribers.push(sub);
                        }
                    });
                } else {
                    if (!beer.subscribers.includes(updates[key])) {
                        beer.subscribers.push(updates[key]);
                    }
                }
            } else if (updates[key] !== undefined) {
                beer[key] = updates[key];
            }
        }
        await beer.save();
        res.status(200).json(beer);
    } catch (error) {
        return next(error);
    }
});

// Get all beerWithMe posts, you can paginate and filter posts by bars
router.get("/", async (req, res, next) => {
    try {
        console.log(req.query);
        const { page = 1, limit = 20, barId } = req.query;

        const filter = {};

        if (barId) {
            filter.bar_id = barId;
        }

        const skip = (parseInt(page) - 1) * parseInt(limit);

        const [beerWithMe, total] = await Promise.all([
            BeerWithMe.find(filter)
                .skip(skip)
                .limit(parseInt(limit))
                .sort({ createdAt: -1, _id: -1 }),

            BeerWithMe.countDocuments(filter),
        ]);

        // 5. Return Data + Meta Information
        res.status(201).json({
            data: beerWithMe,
            meta: {
                totalItems: total,
                totalPages: Math.ceil(total / limit),
                currentPage: parseInt(page),
                itemsPerPage: parseInt(limit),
            },
        });
    } catch (error) {
        return next(error);
    }
});

// Get a beerWithMe post by ID
router.get("/:id", async (req, res, next) => {
    try {
        const beer = await BeerWithMe.findById(req.params.id);
        if (!beer) {
            return next(new AppError("beerWithMe not found", 404));
        }
        res.status(200).json(beer);
    } catch (error) {
        return next(error);
    }
});

// Delete a beerWithMe by ID
router.delete("/:id", authenticate, async (req, res, next) => {
    try {
        const beer = await BeerWithMe.findByIdAndDelete(req.params.id);
        if (!beer) {
            return next(new AppError("beerWithMe not found", 404));
        }
        res.status(200).json({ message: "beerWithMe deleted successfully" });
    } catch (error) {
        return next(error);
    }
});

// Delete a beerWithMe by ID
router.delete("/:id", async (req, res, next) => {
    try {
        const beer = await BeerWithMe.findByIdAndDelete(req.params.id);
        if (!beer) {
            return next(new AppError("beerWithMe not found", 404));
        }
        res.status(200).json({ message: "beerWithMe deleted successfully" });
    } catch (error) {
        return next(error);
    }
});


export default router;
