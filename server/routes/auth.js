const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const router = express.Router();

function signToken(user) {
    return jwt.sign({ id: user._id, email: user.email, role: user.role }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRATION
    });
}

router.post('/register', async (req, res) => {
    try {
        const { username, email, password, role } = req.body;

        if(role === 'admin' && !email.toLowerCase().endsWith('@company.in')) {
            return res.status(400).json({ message: "Admin accounts must use a company email ending with '@company.in'" });
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = new User({ ...req.body, password: hashedPassword });
        await user.save();
        const token = signToken(user);
        res.status(201).json({ token, user: { id: user._id, email: user.email, username: user.username, role: user.role }, });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({ message: 'Invalid email or password' });
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ message: 'Invalid email or password' });
        }
        const token = signToken(user);
        res.status(200).json({ token, user: { id: user._id, email: user.email, username: user.username, role: user.role }, });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;