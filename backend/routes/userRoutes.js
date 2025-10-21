import express from 'express';
const router = express.Router();
import User from '../models/User.js'; 
import jwt from 'jsonwebtoken';

// Helper function to generate a JWT token
const generateToken = (id, role) => {
    return jwt.sign({ id, role }, process.env.JWT_SECRET, {
        expiresIn: '30d',
    });
};

// @route POST /api/users/register
// @desc Register a new user (FIXED for consistency)
router.post('/register', async (req, res) => {
    const { username, email, password } = req.body;

    try {
        const lowerCaseEmail = email.toLowerCase();
        
        // Check for existing user using lowercase email
        const userExists = await User.findOne({ email: lowerCaseEmail }); 

        if (userExists) {
            console.log(`❌ REGISTRATION FAILED: User already exists for email: ${lowerCaseEmail}`);
            return res.status(400).json({ message: 'User already exists' });
        }

        // Create user, ensuring email is saved in lowercase
        const user = await User.create({ 
            username, 
            email: lowerCaseEmail, 
            password // Hashing handled by model pre-save hook
        });
        
        console.log(`✅ USER CREATED SUCCESSFULLY. ID: ${user._id}`);

        res.status(201).json({
            _id: user._id,
            username: user.username,
            email: user.email,
            role: user.role,
            token: generateToken(user._id, user.role),
        });
    } catch (error) {
        // Log critical save error
        console.error('🔴 CRITICAL: Database Save Error during Registration:', error); 
        
        if (error.code === 11000) {
             return res.status(400).json({ message: 'User with that email or username already exists (Database unique index error).' });
        }
        res.status(500).json({ message: 'Server error during registration. Check server console.' });
    }
});

// @route POST /api/users/login
// @desc Authenticate user & get token (FIXED for consistency)
router.post('/login', async (req, res) => {
    const { email, password } = req.body;

    try {
        // FIX: Convert incoming email to lowercase for reliable searching
        const user = await User.findOne({ email: email.toLowerCase() }); 

        if (user && (await user.matchPassword(password))) {
            res.json({
                _id: user._id,
                username: user.username,
                email: user.email,
                role: user.role,
                token: generateToken(user._id, user.role),
            });
        } else {
            // This is the "Invalid email or password" error
            res.status(401).json({ message: 'Invalid email or password' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default router;