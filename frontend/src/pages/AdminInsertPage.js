import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const AdminInsertPage = ({ userInfo }) => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '', brand: '', type: 'Car', price: '', fuelType: '', 
        description: '', images: [''], specs: { Engine: '', Power: '' }
    });
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);

    // Redirect non-admin users
    useEffect(() => {
        if (!userInfo || userInfo.role !== 'admin') {
            navigate('/login');
        }
    }, [userInfo, navigate]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSpecChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ 
            ...prev, 
            specs: { ...prev.specs, [name]: value } 
        }));
    };

    const submitHandler = async (e) => {
        e.preventDefault();
        setMessage('');
        setLoading(true);

        try {
            const config = {
                headers: { 
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${userInfo.token}`, // Send token for admin check
                },
            };
            
            // Format data before sending
            const vehicleData = {
                ...formData,
                price: parseFloat(formData.price),
                images: formData.images.filter(url => url.trim() !== ''),
            };

            await axios.post('/api/vehicles', vehicleData, config);
            
            setMessage('Vehicle created successfully!');
            // Reset form after successful submission
            setFormData({
                name: '', brand: '', type: 'Car', price: '', fuelType: '', 
                description: '', images: [''], specs: { Engine: '', Power: '' }
            });

        } catch (error) {
            const errMsg = error.response && error.response.data.message
                ? error.response.data.message
                : 'Vehicle creation failed. Check authentication and server.';
            setMessage(`Error: ${errMsg}`);
        } finally {
            setLoading(false);
        }
    };

    if (!userInfo || userInfo.role !== 'admin') {
        return <div className="container page-section">Access Denied. Redirecting to login...</div>;
    }

    return (
        <div className="container page-section">
            <h1 className="section-title">Admin: Insert New Vehicle</h1>
            <p className='text-muted'>Logged in as Admin: **{userInfo.username}**</p>
            
            <form onSubmit={submitHandler} className="insert-form">
                {message && <p className={message.startsWith('Error') ? 'error-message' : 'success-message'}>{message}</p>}

                {/* Basic Info */}
                <div className="form-group">
                    <label>Name</label>
                    <input type="text" name="name" value={formData.name} onChange={handleChange} required />
                </div>
                <div className="form-group">
                    <label>Brand</label>
                    <input type="text" name="brand" value={formData.brand} onChange={handleChange} required />
                </div>
                <div className="form-group">
                    <label>Type</label>
                    <select name="type" value={formData.type} onChange={handleChange}>
                        <option value="Car">Car</option>
                        <option value="Truck">Truck</option>
                        <option value="Bus">Bus</option>
                        <option value="Bike">Bike</option>
                    </select>
                </div>
                <div className="form-group">
                    <label>Price (₹)</label>
                    <input type="number" name="price" value={formData.price} onChange={handleChange} required />
                </div>
                <div className="form-group">
                    <label>Fuel Type</label>
                    <input type="text" name="fuelType" value={formData.fuelType} onChange={handleChange} required />
                </div>

                {/* Description */}
                <div className="form-group">
                    <label>Description</label>
                    <textarea name="description" value={formData.description} onChange={handleChange} rows="3"></textarea>
                </div>

                {/* Specs (Simple example) */}
                <h3 className='subsection-title'>Key Specifications</h3>
                <div className="form-group-grid">
                    <div className="form-group">
                        <label>Engine</label>
                        <input type="text" name="Engine" value={formData.specs.Engine} onChange={handleSpecChange} />
                    </div>
                    <div className="form-group">
                        <label>Power (HP)</label>
                        <input type="text" name="Power" value={formData.specs.Power} onChange={handleSpecChange} />
                    </div>
                </div>

                {/* Image URL (Simple input for one image) */}
                <h3 className='subsection-title'>Image URL</h3>
                <div className="form-group">
                    <label>Image URL (Main)</label>
                    <input 
                        type="text" 
                        value={formData.images[0]} 
                        onChange={(e) => setFormData(p => ({ ...p, images: [e.target.value] }))} 
                        placeholder="Paste image URL here"
                    />
                </div>


                <button type="submit" disabled={loading}>
                    {loading ? 'Inserting...' : 'Insert Vehicle Data'}
                </button>
            </form>
        </div>
    );
};

export default AdminInsertPage;