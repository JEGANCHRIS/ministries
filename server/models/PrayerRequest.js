const mongoose = require('mongoose');

const PrayerRequestSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: false
    },
    request: {
        type: String,
        required: true
    },
    date: {
        type: Date,
        default: Date.now
    },
    status: {
        type: String,
        enum: ['New', 'Prayed', 'Archived'],
        default: 'New'
    }
});

module.exports = mongoose.model('PrayerRequest', PrayerRequestSchema);
