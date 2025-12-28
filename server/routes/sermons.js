const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const Sermon = require('../models/Sermon');

// @route   GET api/sermons
// @desc    Get all sermons
// @access  Public
router.get('/', async (req, res) => {
    try {
        const sermons = await Sermon.find().sort({ date: -1 });
        res.json(sermons);
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

// @route   POST api/sermons
// @desc    Create a sermon
// @access  Private (Admin)
router.post('/', auth, async (req, res) => {
    const { title, description, videoUrl, date } = req.body;

    // Simple validation
    if (!title || !description || !videoUrl) {
        return res.status(400).json({ msg: 'Please enter all fields' });
    }

    try {
        const newSermon = new Sermon({
            title,
            description,
            videoUrl,
            date
        });

        const sermon = await newSermon.save();
        res.json(sermon);
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

// @route   DELETE api/sermons/:id
// @desc    Delete a sermon
// @access  Private (Admin)
router.delete('/:id', auth, async (req, res) => {
    try {
        const sermon = await Sermon.findById(req.params.id);
        if (!sermon) return res.status(404).json({ msg: 'Sermon not found' });

        await sermon.deleteOne(); // or remove() depending on Mongoose version, deleteOne is safer now
        res.json({ success: true });
    } catch (err) {
        res.status(404).json({ success: false });
    }
});

module.exports = router;
