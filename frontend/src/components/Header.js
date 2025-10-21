import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className="header">
      <div className="container header-nav">
        
        <Link to="/" className="nav-logo">Vehixplore</Link>
        <nav className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/vehicles">Vehicles</Link> {/* Optional: A dedicated page for all vehicles */}
          <Link to="/compare">Compare</Link> {/* Optional: A dedicated page for comparison */}
          <Link to="/recommend">AI Recommender</Link> {/* Add this link */}
          <Link to="/login">Login</Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;