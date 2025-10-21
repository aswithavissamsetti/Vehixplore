import React, { useState } from 'react';
import axios from 'axios';
import VehicleCard from '../components/VehicleCard';

const RecommenderPage = () => {
    const [budget, setBudget] = useState('');
    const [purpose, setPurpose] = useState('');
    const [loading, setLoading] = useState(false);
    const [recommendations, setRecommendations] = useState([]);
    const [message, setMessage] = useState('Enter your preferences to get personalized recommendations.');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setRecommendations([]);
        setMessage('Searching for the best vehicles for you...');

        try {
            // Attempt to hit the dedicated backend recommendation route
            const { data } = await axios.post('/api/vehicles/recommend', {
                budget: budget, 
                purpose: purpose 
            });

            if (data && data.length > 0) {
                setRecommendations(data);
                setMessage(`Found ${data.length} recommendations based on your needs.`);
            } else {
                setMessage('No vehicles matched your criteria. Try adjusting your budget or purpose.');
            }

        } catch (error) {
            console.error('Recommender error (Backend route /api/recommend likely missing or failed):', error.response ? error.response.status : error.message);
            
            // FALLBACK: Fetch a sample of ALL vehicles if the /api/recommend route fails
            try {
                const { data: allVehicles } = await axios.get('/api/vehicles');
                setRecommendations(allVehicles.slice(0, 3));
                setMessage('Error connecting to the AI service. Showing featured vehicles as a sample.');
            } catch (fallbackError) {
                setMessage('Service unavailable. Please check backend connection.');
            }

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container page-section">
            <h1 className="section-title">AI Vehicle Recommender</h1>
            <p className='text-muted'>Tell us a bit about what you need, and we'll suggest the best vehicle.</p>

            <form onSubmit={handleSubmit} className="recommender-form">
                <div className="form-group">
                    <label htmlFor="budget">Max Budget (e.g., 5000000)</label>
                    <input
                        type="number"
                        id="budget"
                        value={budget}
                        onChange={(e) => setBudget(e.target.value)}
                        placeholder="Enter your maximum budget (in ₹)"
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="purpose">Vehicle Purpose</label>
                    <select
                        id="purpose"
                        value={purpose}
                        onChange={(e) => setPurpose(e.target.value)}
                        required
                    >
                        <option value="">-- Select Purpose --</option>
                        <option value="City Commuting">City Commuting</option>
                        <option value="Long Distance Travel">Long Distance Travel</option>
                        <option value="Heavy Duty Logistics">Heavy Duty Logistics</option>
                        <option value="Off-roading/Adventure">Off-roading/Adventure</option>
                    </select>
                </div>

                <button type="submit" disabled={loading}>
                    {loading ? 'Recommending...' : 'Get Recommendations'}
                </button>
            </form>

            <div className="recommendations-results">
                <h3 className='message'>{message}</h3>
                <div className="vehicles-grid">
                    {recommendations.map((vehicle) => (
                        <VehicleCard key={vehicle._id} vehicle={vehicle} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default RecommenderPage;