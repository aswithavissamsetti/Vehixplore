// const mongoose = require('mongoose');
import mongoose from 'mongoose';
import bcrypt  from 'bcryptjs';

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true,
        trim: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true, // Ensures all emails are stored in lowercase
    },
    password: {
        type: String,
        required: true,
    },
    role: {
        type: String,
        enum: ['user', 'admin'],
        default: 'user',
    },
}, {
    timestamps: true
});

// Pre-save hook to hash the password before saving
userSchema.pre('save', async function(next) {
    if (!this.isModified('password')) {
        return next();
    }
    
    try {
        const salt = await bcrypt.genSalt(10);
        this.password = await bcrypt.hash(this.password, salt);
        console.log(`✅ Password Hashed successfully for user: ${this.email}`);
        next();
    } catch (error) {
        // CRITICAL: Log error if hashing fails (likely due to missing bcryptjs or server issue)
        console.error("🔴 CRITICAL: Bcrypt Hashing failed:", error.message); 
        next(error); // Stop the save operation
    }
});

// Method to compare entered password with hashed password
userSchema.methods.matchPassword = async function(enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model('User', userSchema);
export default User;