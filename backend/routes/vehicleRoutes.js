import express from 'express';

// Convert require to import

import Vehicle from '../models/Vehicle.js';

// Convert require to import, and ensure the .js extension is present

import { protect, admin } from '../middleware/authMiddleware.js';



const router = express.Router();



// -------------------------------------------------------------------

// IMPORTANT: Add all your Existing GET routes here (they must also use

// the new 'import' syntax for any models/middleware they use)

// -------------------------------------------------------------------



// Example Existing GET route (Must use the new import syntax)



router.get('/', async (req, res) => {

    try {

        const vehicles = await Vehicle.find({});

        res.json(vehicles);

    } catch (error) {

        res.status(500).json({ message: 'Error fetching vehicles' });

    }

});

// File: backend/routes/vehicleRoutes.js (Insert this block)

// @route GET /api/vehicles/:id
// @desc Fetch a single vehicle by ID
// @access Public
router.get('/:id', async (req, res) => {
    try {
        // Use findById to query the database by the ID from the URL parameter
        const vehicle = await Vehicle.findById(req.params.id);

        if (vehicle) {
            // Success: Return the vehicle data
            res.json(vehicle);
        } else {
            // Failure: Vehicle not found
            res.status(404).json({ message: 'Vehicle not found' });
        }
    } catch (error) {
        // Handle invalid ID format (Mongoose Error)
        console.error("Error fetching single vehicle:", error);
        res.status(400).json({ message: 'Invalid vehicle ID format.' });
    }
});

// -------------------------------------------------------------------
// POST route for admin remains below
// -------------------------------------------------------------------

// @route POST /api/vehicles
// ... (rest of the POST route) ...



// @route POST /api/vehicles

// @desc Create a new vehicle (ADMIN ONLY)

// @access Private/Admin

router.post('/', protect, admin, async (req, res) => {

    try {

        // You'd typically get the full vehicle data from req.body

        const { name, brand, type, price, fuelType, description, images, specs } = req.body;



        const newVehicle = new Vehicle({

            name,

            brand,

            type,

            price,

            fuelType,

            description,

            images: images || [], // Ensure images is an array

            specs: specs || {},

            user: req.user._id, // Assign the admin user who created it

        });



        const createdVehicle = await newVehicle.save();

        res.status(201).json(createdVehicle);

    } catch (error) {

        // Mongoose validation errors or database errors

        console.error("Error creating vehicle:", error);

        res.status(500).json({ message: 'Failed to create vehicle.', error: error.message });

    }

});

// File: backend/routes/vehicleRoutes.js

// ... (existing imports and other routes)

// @route POST /api/vehicles/recommend
// @desc Get vehicle recommendations based on criteria (e.g., price and type)
// @access Public (No protection needed for a recommendation engine)
router.post('/recommend', async (req, res) => {
    try {
        const { maxPrice, vehicleType, fuelType } = req.body;
        
        // 1. Build the Mongoose Query Filter
        let filter = {};

        // Filter by Price: Use $lte (less than or equal to)
        if (maxPrice) {
            // Price is stored in the database, so we apply the filter directly
            // We use the $lte operator to find vehicles where price is less than or equal to the maxPrice
            filter.price = { $lte: Number(maxPrice) };
        }

        // Filter by Vehicle Type (e.g., Sedan, SUV, Truck)
        if (vehicleType) {
            // Note: Mongoose queries are case-sensitive by default. 
            // If vehicleType from the client or the database is inconsistent, 
            // you might need a regex like: filter.type = new RegExp(vehicleType, 'i');
            filter.type = vehicleType; 
        }

        // Filter by Fuel Type (e.g., Petrol, Diesel, Electric)
        if (fuelType) {
             filter.fuelType = fuelType;
        }

        // 2. Execute the Query
        // Find documents matching the criteria
        let recommendations = await Vehicle.find(filter)
            // Optional: Sort by price low-to-high (or by a relevance score if implemented)
            .sort({ price: 1 }) 
            // Optional: Limit the number of results to keep the response fast and manageable
            .limit(10)
            .select('name brand type price images'); // Only return essential fields

        // 3. Send the response
        res.json(recommendations);

    } catch (error) {
        console.error("Error fetching recommendations:", error);
        res.status(500).json({ message: 'Error generating recommendations', error: error.message });
    }
});

// ... (existing 'export default router')

// This is correct for ES Modules

export default router;