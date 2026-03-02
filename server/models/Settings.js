const mongoose = require('mongoose');

const settingsSchema = new mongoose.Schema({
    github: {
        type: String,
        default: 'https://github.com/shailu15',
    },
    twitter: {
        type: String,
        default: 'https://twitter.com/shailu15',
    },
    linkedin: {
        type: String,
        default: 'https://linkedin.com/in/shailu15',
    }
}, { timestamps: true });

// We only ever need ONE settings document for the entire app.
module.exports = mongoose.model('Settings', settingsSchema);
