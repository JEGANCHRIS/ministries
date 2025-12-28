const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const ContactMessage = require('../models/ContactMessage');

// @route   POST api/contacts
// @desc    Submit a contact message
// @access  Public
router.post('/', async (req, res) => {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
        return res.status(400).json({ msg: 'Please enter all fields' });
    }

    try {
        const newContact = new ContactMessage({
            name,
            email,
            message
        });

        const contact = await newContact.save();
        res.json(contact);
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

// @route   GET api/contacts
// @desc    Get all contact messages
// @access  Private (Admin)
router.get('/', auth, async (req, res) => {
    try {
        const contacts = await ContactMessage.find().sort({ date: -1 });
        res.json(contacts);
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

module.exports = router;
