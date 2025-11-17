import express from 'express';
import mongoose from 'mongoose';
import { beerWithMeSchema } from '../models/DatabaseSchema.js';
const BeerWithMe = mongoose.model('beerWithMe', beerWithMeSchema)
const router = express.Router();

// Create a new beerWithMePost
router.post('/', async (req, res) => {
    try {
        const newBeerWithMe = new BeerWithMe(req.body);
        await newBeerWithMe.save();
        res.status(201).json(newBeerWithMe);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});
//update a beerWithMe by id
router.patch('/:id', async (req, res) => {
    try {
        const beer = await BeerWithMe.findById(req.params.id);
        if (!beer) {
            return res.status(404).json({ error: 'beerWithMe not found' });
        }

        const updates = req.body;
        for (let key in updates) {
            if(key == "subscribers"){
                if (!updates[key]) continue;
                if (!Array.isArray(beer.subscribers)) {
                    beer.subscribers = [];
                }
                if (Array.isArray(updates[key])) {
                    updates[key].forEach(sub => {
                        if (!beer.subscribers.includes(sub)) {
                            beer.subscribers.push(sub);
                        }
                    });
                } else {
                    if (!beer.subscribers.includes(updates[key])) {
                        beer.subscribers.push(updates[key]);
                    }
                }
            }
            else if (updates[key] !== undefined) {
                beer[key] = updates[key];
            }
        }
        await beer.save();
        res.json(beer);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});
// Get all beerWithMe posts
router.get('/', async (req, res) => {
    try {
        const beerWithMes = await BeerWithMe.find();
        res.json(beerWithMes);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});
// Get a beerWithMe post by ID
router.get('/:id', async (req, res) => {
    try {
        const beer = await BeerWithMe.findById(req.params.id);
        if (!beer) {
            return res.status(404).json({ error: 'beerWithMe not found' });
        }
        res.json(beer);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});
// Delete a beerWithMe by ID
router.delete('/:id', async (req, res) => {
    try {
        const beer = await BeerWithMe.findByIdAndDelete(req.params.id);
        if (!beer) {
            return res.status(404).json({ error: 'beerWithMe not found' });
        }
        res.json({ message: 'beerWithMe deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});
export default router;
