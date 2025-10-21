import express from 'express';
import dotenv from 'dotenv';
// Correct Path: assumes db.js is in backend/config/
import connectDB from './config/db.js'; 

// Correct Paths: assumes routes are in backend/routes/
import vehicleRoutes from './routes/vehicleRoutes.js'; 
import userRoutes from './routes/userRoutes.js'; 

// Load environment variables immediately
dotenv.config();

// Attempt to connect to the database
connectDB();

const app = express();

// Middleware to parse JSON body requests
app.use(express.json());

// Basic test route
app.get('/', (req, res) => {
    res.send('API is running...');
});

// Route Mounts
app.use('/api/vehicles', vehicleRoutes);
app.use('/api/users', userRoutes); 

// Basic error handler (You might want a more detailed one later)
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ 
        message: 'Server Error: Something broke!', 
        error: err.message 
    });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`🎉 Server running on port ${PORT}`);
});