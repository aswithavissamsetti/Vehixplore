import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import VehicleCard from '../components/VehicleCard';

const API_URL = '/api/vehicles'; 

const HomePage = () => {
  const [vehicles, setVehicles] = useState([]);
  const [vehicle1, setVehicle1] = useState(null);
  const [vehicle2, setVehicle2] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [displayedVehicles, setDisplayedVehicles] = useState([]); 
  const [selectedType, setSelectedType] = useState('Featured'); 

  // Fetch ALL vehicles on initial load
  useEffect(() => {
    const fetchVehicles = async () => {
      try {
        const { data } = await axios.get(API_URL);
        setVehicles(data);
        // Initially, display only the featured vehicles (first 3)
        setDisplayedVehicles(data.slice(0, 3)); 
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch vehicles. Check if the backend is running.');
        setLoading(false);
      }
    };
    fetchVehicles();
  }, []);

  // Handler for clicking a category button to filter vehicles
  const handleTypeClick = async (type) => {
    setSelectedType(type);
    
    if (type === 'Featured') {
      // If 'Featured' is clicked, show the first 3 vehicles from the full list
      setDisplayedVehicles(vehicles.slice(0, 3));
    } else {
        // Filter from the already fetched full list for simplicity and speed
        const filtered = vehicles.filter(v => v.type === type);
        setDisplayedVehicles(filtered);
    }
  };

  // Handler for comparison dropdown selection
  const handleCompareSelect = async (e, vehicleNum) => {
    const vehicleId = e.target.value;
    if (!vehicleId) {
      vehicleNum === 1 ? setVehicle1(null) : setVehicle2(null);
      return;
    }
    try {
      // Fetches data for a single vehicle by ID
      const { data } = await axios.get(`${API_URL}/${vehicleId}`);
      if (data) {
        vehicleNum === 1 ? setVehicle1(data) : setVehicle2(data);
      }
    } catch (error) {
      console.error('Error fetching vehicle for comparison:', error);
    }
  };

  // Renders the dynamic specs table for comparison (used locally)
  const renderSpecsTable = (vehicle) => {
    if (!vehicle || !vehicle.specs) return <p className='text-muted'>Select a vehicle to see specifications.</p>;

    const specEntries = Object.entries(vehicle.specs);

    return (
      <table className="specs-table">
        <tbody>
          <tr><td>Brand:</td><td>{vehicle.brand}</td></tr>
          <tr><td>Type:</td><td>{vehicle.type}</td></tr>
          <tr><td>Price:</td><td>₹{vehicle.price.toLocaleString('en-IN') || 'N/A'}</td></tr>
          <tr><td>Fuel Type:</td><td>{vehicle.fuelType}</td></tr>
          
          {specEntries.map(([key, value]) => (
            <tr key={key}>
              <td>{key}:</td>
              <td>{value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    );
  };
  
  if (loading) return <div className="container page-section">Loading vehicles...</div>;
  if (error) return <div className="container page-section" style={{ color: 'red' }}>{error}</div>;


  return (
    <>
      {/* 1. Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>EXPLORE. COMPARE. DRIVE.</h1>
          <p>Find your next vehicle with Vehixplore.</p>
          <Link to="/recommend" className="hero-btn">AI Recommender</Link>
        </div>
      </section>

      <div className="container">

        {/* 2. Vehicle Categories Section (Filter Buttons) */}
        <section className="page-section">
            <h2 className="section-title">Vehicle Categories</h2>
            <div className="categories-container">
                <div className={`category-item ${selectedType === 'Featured' ? 'active-filter' : ''}`} onClick={() => handleTypeClick('Featured')}>
                    <div className="category-icon">🌟</div>
                    <h3>FEATURED</h3>
                </div>
                <div className={`category-item ${selectedType === 'Car' ? 'active-filter' : ''}`} onClick={() => handleTypeClick('Car')}>
                    <div className="category-icon">🚗</div>
                    <h3>CARS</h3>
                </div>
                <div className={`category-item ${selectedType === 'Bike' ? 'active-filter' : ''}`} onClick={() => handleTypeClick('Bike')}>
                    <div className="category-icon">🏍️</div>
                    <h3>BIKES</h3>
                </div>
                <div className={`category-item ${selectedType === 'Truck' ? 'active-filter' : ''}`} onClick={() => handleTypeClick('Truck')}>
                    <div className="category-icon">🚚</div>
                    <h3>TRUCKS</h3>
                </div>
                <div className={`category-item ${selectedType === 'Bus' ? 'active-filter' : ''}`} onClick={() => handleTypeClick('Bus')}>
                    <div className="category-icon">🚌</div>
                    <h3>BUSES</h3>
                </div>
            </div>
        </section>

        {/* 3. Vehicles List Section (Now shows filtered list) */}
        <section id="vehicle-list" className="page-section">
          <h2 className="section-title">{selectedType} List</h2>
          <div className="vehicles-grid">
            {displayedVehicles.length > 0 ? (
              displayedVehicles.map((vehicle) => (
                <VehicleCard key={vehicle._id} vehicle={vehicle} />
              ))
            ) : (
              <p className='text-muted' style={{ textAlign: 'center', width: '100%' }}>No vehicles found for this category.</p>
            )}
          </div>
        </section>

        {/* 4. Compare Vehicles Section (Remains the same) */}
        <section className="page-section">
          <h2 className="section-title">Compare Vehicles</h2>
          <div className="compare-container">
            
            <div className="compare-vehicle">
              <select onChange={(e) => handleCompareSelect(e, 1)}>
                <option value="">-- Select Vehicle 1 --</option>
                {vehicles.map((v) => 
                  <option key={v._id} value={v._id}>
                    {v.name} ({v.brand})
                  </option>
                )}
              </select>
              {renderSpecsTable(vehicle1)}
            </div>
            
            <div className="compare-vehicle">
              <select onChange={(e) => handleCompareSelect(e, 2)}>
                <option value="">-- Select Vehicle 2 --</option>
                {vehicles.map((v) => 
                  <option key={v._id} value={v._id}>
                    {v.name} ({v.brand})
                  </option>
                )}
              </select>
              {renderSpecsTable(vehicle2)}
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default HomePage;