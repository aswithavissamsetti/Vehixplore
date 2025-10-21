import React, { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';

const RegisterPage = ({ setUserInfo }) => {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const submitHandler = async (e) => {
        e.preventDefault();
        setError(null);
        setLoading(true);

        try {
            const config = {
                headers: { 'Content-Type': 'application/json' },
            };

            const { data } = await axios.post('/api/users/register', { username, email, password }, config);
            
            // Save user info (including the token) to state and local storage
            localStorage.setItem('userInfo', JSON.stringify(data));
            setUserInfo(data); 

            // Redirect to the home page after successful registration
            navigate('/');
            
        } catch (err) {
            // Parse error message from backend
            const errMsg = err.response && err.response.data && err.response.data.message
                ? err.response.data.message
                : 'Registration failed. Check server status and network.';
            setError(errMsg);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container page-section">
            <h1 className="section-title">User Registration</h1>
            <form onSubmit={submitHandler} className="auth-form">
                {error && <p className="error-message" style={{color: 'red', fontWeight: 'bold'}}>{error}</p>}
                
                <div className="form-group">
                    <label>Username</label>
                    <input
                        type="text"
                        placeholder="Enter username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    />
                </div>
                <div className="form-group">
                    <label>Email Address</label>
                    <input
                        type="email"
                        placeholder="Enter email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>
                <div className="form-group">
                    <label>Password</label>
                    <input
                        type="password"
                        placeholder="Enter password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>
                <button type="submit" disabled={loading}>
                    {loading ? 'Registering...' : 'Register'}
                </button>
            </form>

            <div className="auth-footer">
                Already have an account? <Link to="/login">Login Here</Link>
            </div>
        </div>
    );
};

export default RegisterPage;