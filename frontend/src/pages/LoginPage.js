import React, { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom'; // Import Link

const LoginPage = ({ setUserInfo }) => {
    // ... (existing state and submitHandler remain the same) ...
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

            const { data } = await axios.post('/api/users/login', { email, password }, config);
            
            localStorage.setItem('userInfo', JSON.stringify(data));
            setUserInfo(data); 

            navigate('/');
            
        } catch (err) {
            const errMsg = err.response && err.response.data.message
                ? err.response.data.message
                : 'Login failed. Check server connection.';
            setError(errMsg);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container page-section">
            <h1 className="section-title">User Login</h1>
            <form onSubmit={submitHandler} className="auth-form">
                {error && <p className="error-message" style={{color: 'red'}}>{error}</p>}
                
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
                    {loading ? 'Logging In...' : 'Login'}
                </button>
            </form>
            
            {/* ADD THIS LINK */}
            <div className="auth-footer">
                New Customer? <Link to="/register">Register Here</Link>
            </div>
        </div>
    );
};

export default LoginPage;