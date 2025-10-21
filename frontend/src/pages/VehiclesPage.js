import React, { useState, useEffect } from 'react';
import axios from 'axios';
import VehicleCard from '../components/VehicleCard';

const VehiclesPage = () => {
    const [vehicles, setVehicles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [filterType, setFilterType] = useState('');
    const [searchTerm, setSearchTerm] = useState('');

    // Hardcode available vehicle types for the dropdown
    const vehicleTypes = ['Car', 'Truck', 'Bus', 'Bike']; 

    useEffect(() => {
        const fetchVehicles = async () => {
            try {
                // Fetch all vehicles
                const { data } = await axios.get('/api/vehicles');
                setVehicles(data);
                setLoading(false);
            } catch (err) {
                setError('Failed to fetch vehicles. Please check backend connection.');
                setLoading(false);
            }
        };
        fetchVehicles();
    }, []);

    // Apply filters and search logic
    const filteredVehicles = vehicles
        .filter(vehicle => 
            // Filter by selected type (if filterType is set)
            filterType === '' || vehicle.type === filterType
        )
        .filter(vehicle => 
            // Filter by search term (case-insensitive on name and brand)
            vehicle.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            vehicle.brand.toLowerCase().includes(searchTerm.toLowerCase())
        );

    if (loading) return <div className="container page-section">Loading vehicles...</div>;
    if (error) return <div className="container page-section" style={{ color: 'red' }}>{error}</div>;


    return (
        <div className="container page-section">
            <h1 className="section-title">Vehicle Catalog</h1>

            <div className="filter-bar">
                {/* Search Bar */}
                <input 
                    type="text" 
                    placeholder="Search by name or brand..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="search-input"
                />

                {/* Type Filter Dropdown */}
                <select 
                    value={filterType} 
                    onChange={(e) => setFilterType(e.target.value)}
                    className="type-select"
                >
                    <option value="">All Types</option>
                    {vehicleTypes.map(type => (
                        <option key={type} value={type}>{type.toUpperCase()}</option>
                    ))}
                </select>
            </div>

            <p className="results-count">Showing {filteredVehicles.length} vehicles</p>

            <div className="vehicles-grid">
                {filteredVehicles.length > 0 ? (
                    filteredVehicles.map((vehicle) => (
                        <VehicleCard key={vehicle._id} vehicle={vehicle} />
                    ))
                ) : (
                    <p style={{ textAlign: 'center', width: '100%', padding: '20px' }}>
                        No vehicles match your current search and filter criteria.
                    </p>
                )}
            </div>
        </div>
    );
};

export default VehiclesPage;