const express = require('express');
const Settings = require('../models/Settings');
const router = express.Router();

// GET global settings (creates default if it doesn't exist)
router.get('/', async (req, res) => {
    try {
        let settings = await Settings.findOne();

        // Auto-create the initial settings document if it's the first time
        if (!settings) {
            settings = new Settings({
                github: 'https://github.com/shailu15',
                twitter: 'https://twitter.com/shailu15',
                linkedin: 'https://linkedin.com/in/shailu15'
            });
            await settings.save();
        } else if (!settings.github && !settings.twitter && !settings.linkedin) {
            settings.github = 'https://github.com/shailu15';
            settings.twitter = 'https://twitter.com/shailu15';
            settings.linkedin = 'https://linkedin.com/in/shailu15';
            await settings.save();
        }

        res.json(settings);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// PUT to update settings
router.put('/', async (req, res) => {
    const { github, twitter, linkedin } = req.body;

    try {
        let settings = await Settings.findOne();

        if (!settings) {
            settings = new Settings({ github, twitter, linkedin });
        } else {
            settings.github = github !== undefined ? github : settings.github;
            settings.twitter = twitter !== undefined ? twitter : settings.twitter;
            settings.linkedin = linkedin !== undefined ? linkedin : settings.linkedin;
        }

        const updatedSettings = await settings.save();
        res.json(updatedSettings);

    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

module.exports = router;
