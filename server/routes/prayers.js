const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const PrayerRequest = require('../models/PrayerRequest');

// @route   POST api/prayers
// @desc    Submit a prayer request
// @access  Public
router.post('/', async (req, res) => {
    const { name, email, request } = req.body;

    if (!name || !request) {
        return res.status(400).json({ msg: 'Please enter name and request' });
    }

    try {
        const newPrayer = new PrayerRequest({
            name,
            email,
            request
        });

        const prayer = await newPrayer.save();
        res.json(prayer);
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

// @route   GET api/prayers
// @desc    Get all prayer requests
// @access  Private (Admin)
router.get('/', auth, async (req, res) => {
    try {
        const prayers = await PrayerRequest.find().sort({ date: -1 });
        res.json(prayers);
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

module.exports = router;
