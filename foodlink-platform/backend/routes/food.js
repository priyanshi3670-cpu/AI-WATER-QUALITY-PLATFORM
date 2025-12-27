const router = require('express').Router();
let FoodListing = require('../models/food.model');
const auth = require('../middleware/auth');

// Get all food listings
router.get('/', async (req, res) => {
  try {
    const foodListings = await FoodListing.find({ status: 'available' }).populate('donor', 'username');
    res.json(foodListings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add a new food listing
router.post('/', auth, async (req, res) => {
  try {
    const { name, quantity, pickupLocation, expiryTime, location } = req.body;
    
    const newFoodListing = new FoodListing({
      name,
      quantity,
      pickupLocation,
      expiryTime,
      location,
      donor: req.user
    });

    const savedFoodListing = await newFoodListing.save();
    res.json(savedFoodListing);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get a specific food listing
router.get('/:id', async (req, res) => {
  try {
    const foodListing = await FoodListing.findById(req.params.id).populate('donor', 'username');
    if (!foodListing) return res.status(404).json({ msg: 'Food listing not found' });
    res.json(foodListing);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Claim a food listing
router.post('/:id/claim', auth, async (req, res) => {
    try {
        const foodListing = await FoodListing.findById(req.params.id);
        if (!foodListing) {
            return res.status(404).json({ msg: 'Food listing not found' });
        }

        if (foodListing.status === 'claimed') {
            return res.status(400).json({ msg: 'Food listing has already been claimed' });
        }

        foodListing.status = 'claimed';
        await foodListing.save();

        res.json({ msg: 'Food listing claimed successfully', foodListing });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


// Delete a food listing
router.delete('/:id', auth, async (req, res) => {
    try {
        const foodListing = await FoodListing.findOne({ _id: req.params.id, donor: req.user });
        if (!foodListing) {
            return res.status(404).json({ msg: 'Food listing not found or user not authorized' });
        }
        await foodListing.remove();
        res.json({ msg: 'Food listing deleted' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


module.exports = router;
