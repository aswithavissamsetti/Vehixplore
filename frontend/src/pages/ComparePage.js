import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ComparePage = () => {
    const [vehicles, setVehicles] = useState([]);
    const [vehicle1, setVehicle1] = useState(null);
    const [vehicle2, setVehicle2] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Fetch all vehicles to populate dropdowns on component mount
    useEffect(() => {
        const fetchAllVehicles = async () => {
            try {
                const { data } = await axios.get('/api/vehicles');
                setVehicles(data);
                setLoading(false);
            } catch (err) {
                setError('Failed to fetch vehicles for comparison. Check backend connection.');
                setLoading(false);
            }
        };
        fetchAllVehicles();
    }, []);

    // Function to fetch details for a single selected vehicle by ID
    const fetchVehicleDetails = async (id) => {
        if (!id) return null;
        try {
            const { data } = await axios.get(`/api/vehicles/${id}`);
            return data;
        } catch (error) {
            console.error('Error fetching vehicle details:', error);
            return null;
        }
    };

    // Handler for when a vehicle is selected from a dropdown
    const handleCompareSelect = async (e, vehicleNum) => {
        const vehicleId = e.target.value;
        const details = await fetchVehicleDetails(vehicleId);

        if (vehicleNum === 1) {
            setVehicle1(details);
        } else {
            setVehicle2(details);
        }
    };

    // Collect all unique spec keys from both vehicles for consistent table headers
    const getAllSpecKeys = () => {
        const keys = new Set();
        if (vehicle1 && vehicle1.specs) {
            Object.keys(vehicle1.specs).forEach(key => keys.add(key));
        }
        if (vehicle2 && vehicle2.specs) {
            Object.keys(vehicle2.specs).forEach(key => keys.add(key));
        }
        return Array.from(keys);
    };

    const specKeys = getAllSpecKeys();

    if (loading) return <div className="container page-section">Loading comparison data...</div>;
    if (error) return <div className="container page-section" style={{ color: 'red' }}>{error}</div>;

    return (
        <div className="container page-section comparison-page">
            <h1 className="section-title">Dedicated Vehicle Comparison</h1>
            
            {/* Dropdown Selection Row */}
            <div className="comparison-selection-row">
                {/* Dropdown 1 */}
                <select onChange={(e) => handleCompareSelect(e, 1)} className="compare-select">
                    <option value="">-- Select Vehicle 1 --</option>
                    {vehicles.map((v) => (
                        <option key={v._id} value={v._id}>
                            {v.name} ({v.brand})
                        </option>
                    ))}
                </select>

                {/* Dropdown 2 */}
                <select onChange={(e) => handleCompareSelect(e, 2)} className="compare-select">
                    <option value="">-- Select Vehicle 2 --</option>
                    {vehicles.map((v) => (
                        <option key={v._id} value={v._id}>
                            {v.name} ({v.brand})
                        </option>
                    ))}
                </select>
            </div>

            {/* Comparison Table */}
            <table className="full-comparison-table">
                <thead>
                    <tr>
                        <th className="spec-label">Feature</th>
                        <th>{vehicle1 ? `${vehicle1.name} (${vehicle1.brand})` : 'Vehicle 1'}</th>
                        <th>{vehicle2 ? `${vehicle2.name} (${vehicle2.brand})` : 'Vehicle 2'}</th>
                    </tr>
                </thead>
                <tbody>
                    {/* Basic Info Rows */}
                    <tr className="main-info-row">
                        <td className="spec-label">Image</td>
                        <td>
                            {/* Assumes vehicle has an 'images' array */}
                            {vehicle1 && vehicle1.images && vehicle1.images.length > 0 ? (
                                <img src={vehicle1.images[0]} alt={vehicle1.name} className="compare-img" />
                            ) : 'N/A'}
                        </td>
                        <td>
                             {vehicle2 && vehicle2.images && vehicle2.images.length > 0 ? (
                                <img src={vehicle2.images[0]} alt={vehicle2.name} className="compare-img" />
                            ) : 'N/A'}
                        </td>
                    </tr>
                    <tr>
                        <td className="spec-label">Price</td>
                        <td>{vehicle1 ? `₹${vehicle1.price.toLocaleString('en-IN')}` : 'N/A'}</td>
                        <td>{vehicle2 ? `₹${vehicle2.price.toLocaleString('en-IN')}` : 'N/A'}</td>
                    </tr>
                    <tr>
                        <td className="spec-label">Fuel Type</td>
                        <td>{vehicle1 ? vehicle1.fuelType : 'N/A'}</td>
                        <td>{vehicle2 ? vehicle2.fuelType : 'N/A'}</td>
                    </tr>
                    
                    {/* Dynamic Specs Rows */}
                    <tr className="category-row"><td colSpan="3">Specifications</td></tr>
                    {specKeys.map(key => (
                        <tr key={key}>
                            <td className="spec-label">{key}</td>
                            <td>{vehicle1 && vehicle1.specs ? (vehicle1.specs[key] || 'N/A') : 'N/A'}</td>
                            <td>{vehicle2 && vehicle2.specs ? (vehicle2.specs[key] || 'N/A') : 'N/A'}</td>
                        </tr>
                    ))}
                    
                </tbody>
            </table>

        </div>
    );
};

export default ComparePage;