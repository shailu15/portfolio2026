const express = require('express');
const jwt = require('jsonwebtoken');
const router = express.Router();

router.post('/login', (req, res) => {
    const { username, password } = req.body;

    // Hardcoded for demo purposes as requested
    if (username === 'admin' && password === 'password123') {
        const payload = {
            username: username,
            role: 'admin'
        };

        // Use JWT secret from environment variable
        jwt.sign(
            payload,
            process.env.JWT_SECRET || 'fallback_secret_code_with_shai',
            { expiresIn: '24h' },
            (err, token) => {
                if (err) throw err;
                res.json({ token });
            }
        );
    } else {
        res.status(400).json({ message: 'Invalid credentials' });
    }
});

module.exports = router;
