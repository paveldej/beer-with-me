import express from "express";
import mongoose from "mongoose";
import { beerWithMeSchema } from "../models/DatabaseSchema.js";
import authenticate from "../middleware/AuthValidator.js";

const BeerWithMe = mongoose.model("Post", beerWithMeSchema);
const router = express.Router();

// Create a new beerWithMePost
router.post("/", authenticate, async (req, res) => {
    try {
        const newBeerWithMe = new BeerWithMe(req.body);
        await newBeerWithMe.save();
        res.status(201).json(newBeerWithMe);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

//update a beerWithMe by id
router.patch("/:id", authenticate, async (req, res) => {
    try {
        const beer = await BeerWithMe.findById(req.params.id);
        if (!beer) {
            return res.status(404).json({ error: "beerWithMe not found" });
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
        res.status(400).json({ error: error.message });
    }
});

// Get all beerWithMe posts, you can paginate and filter posts by bars
router.get("/", async (req, res) => {
    try {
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
                .sort({ createdAt: -1 }),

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
        res.status(500).json({ error: error.message });
    }
});

// Get a beerWithMe post by ID
router.get("/:id", async (req, res) => {
    try {
        const beer = await BeerWithMe.findById(req.params.id);
        if (!beer) {
            return res.status(404).json({ error: "beerWithMe not found" });
        }
        res.status(200).json(beer);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Delete a beerWithMe by ID
router.delete("/:id", authenticate, async (req, res) => {
    try {
        const beer = await BeerWithMe.findByIdAndDelete(req.params.id);
        if (!beer) {
            return res.status(404).json({ error: "beerWithMe not found" });
        }
        res.status(200).json({ message: "beerWithMe deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Delete a beerWithMe by ID
router.delete("/:id", async (req, res) => {
    try {
        const beer = await BeerWithMe.findByIdAndDelete(req.params.id);
        if (!beer) {
            return res.status(404).json({ error: "beerWithMe not found" });
        }
        res.status(200).json({ message: "beerWithMe deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});
export default router;
