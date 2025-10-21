import Vehicle from '../models/vehicleModel.js';

// @desc    Fetch all vehicles or by type
// @route   GET /api/vehicles
// @access  Public
const getVehicles = async (req, res) => {
  try {
    const { type } = req.query;
    const filter = type ? { type } : {};
    const vehicles = await Vehicle.find(filter);
    res.json(vehicles);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Fetch a single vehicle by ID
// @route   GET /api/vehicles/:id
// @access  Public
const getVehicleById = async (req, res) => {
    try {
        const vehicle = await Vehicle.findById(req.params.id);
        if (vehicle) {
            res.json(vehicle);
        } else {
            res.status(404).json({ message: 'Vehicle not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Get recommended vehicles based on criteria
// @route   GET /api/vehicles/recommend
// @access  Public
const getRecommendedVehicles = async (req, res) => {
  try {
    const { maxPrice, type } = req.query;
    let filter = {};

    if (type) {
      filter.type = type;
    }

    const allVehicles = await Vehicle.find(filter);

    // Filter by price since it's stored as a string (e.g., "$65,000")
    const recommended = allVehicles.filter(vehicle => {
        // Simple way to extract number from price string (e.g., "$65,000" -> 65000)
        const priceNum = parseInt(vehicle.specs.price.replace(/[^0-9]/g, ''));
        return priceNum <= parseInt(maxPrice);
    });

    res.json(recommended);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};


// EXPORT all defined functions
export { getVehicles, getVehicleById, getRecommendedVehicles };