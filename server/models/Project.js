const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    category: {
        type: String,
        required: true,
        enum: ['Web Development', 'App Development'],
    },
    image: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    websiteLink: {
        type: String,
        required: false,
    },
    githubLink: {
        type: String,
        required: false,
    }
}, { timestamps: true });

module.exports = mongoose.model('Project', projectSchema);
