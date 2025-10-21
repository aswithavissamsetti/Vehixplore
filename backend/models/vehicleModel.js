import jwt from 'jsonwebtoken';
// IMPORTANT: Add the .js extension to local file imports
import User from '../models/User.js'; 

// Middleware to protect routes (ensure user is logged in)
const protect = async (req, res, next) => {
    let token;

    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith('Bearer')
    ) {
        try {
            token = req.headers.authorization.split(' ')[1];

            // Verify token
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            // Attach user to request (excluding password)
            // Note: If User.js uses 'export default', you import it as 'User'.
            req.user = await User.findById(decoded.id).select('-password');

            next();
        } catch (error) {
            console.error(error);
            // Changed status to 401 for consistency when token verification fails
            res.status(401).json({ message: 'Not authorized, token failed' });
        }
    } else { // Added else block to prevent sending headers twice if token is missing
        if (!token) {
            res.status(401).json({ message: 'Not authorized, no token' });
        }
    }
};

// Middleware to restrict access to admin users only
const admin = (req, res, next) => {
    // Note: req.user is set by the 'protect' middleware
    if (req.user && req.user.role === 'admin') {
        next();
    } else {
        res.status(403).json({ message: 'Not authorized as an admin' });
    }
};

// Convert module.exports = { protect, admin }; to named exports
export { protect, admin };