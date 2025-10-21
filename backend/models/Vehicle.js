import mongoose from 'mongoose';

const vehicleSchema = new mongoose.Schema({
    // Basic Identification
    name: {
        type: String,
        required: true,
        trim: true,
    },
    brand: {
        type: String,
        required: true,
        trim: true,
    },
    type: {
        type: String,
        required: true,
        enum: ['Car', 'Truck', 'Bus', 'Bike', 'Other'],
    },
    
    // Core Financial/Operational Data
    price: {
        type: Number,
        required: true,
        min: 0,
    },
    fuelType: {
        type: String,
        required: true,
        enum: ['Petrol', 'Diesel', 'Electric', 'Hybrid', 'CNG'],
    },
    
    // Description and Media
    description: {
        type: String,
        required: true,
    },
    images: [{
        type: String, // Stores URLs for images
    }],

    // Specifications (Flexible key-value structure for comparison)
    specs: {
        type: Map,
        of: String, // Allows for {"Engine": "1.5L Petrol", "Power": "120 HP", ...}
        default: {},
    },
    
    // Optional: Link the vehicle to the user (admin) who created it
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User', // References the User model
        // Required is optional here, but good practice for tracking data origin
    },
}, {
    timestamps: true // Adds createdAt and updatedAt fields automatically
});

const Vehicle = mongoose.model('Vehicle', vehicleSchema);

// Export using ES Module syntax
export default Vehicle;