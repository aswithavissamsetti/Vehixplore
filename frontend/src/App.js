import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Pages
import HomePage from './pages/HomePage';
import VehiclesPage from './pages/VehiclesPage';
import ComparePage from './pages/ComparePage';
import RecommenderPage from './pages/RecommenderPage';
import VehicleDetailPage from './pages/VehiclesPage';
// import LoginPage from './pages/LoginPage';
// import RegisterPage from './pages/RegisterPage'; 
// Auth Pages
import LoginPage from './pages/LoginPage';
// REMOVED: import AdminInsertPage from './pages/AdminInsertPage';
import RegisterPage from './pages/RegisterPage'; 
// Components
import Header from './components/Header'; 
import Footer from './components/Footer'; 

// Import your global CSS here (e.g., './App.css')
import './App.css'; 

function App() {
  // Global state for user information
  const [userInfo, setUserInfo] = useState(
    JSON.parse(localStorage.getItem('userInfo')) || null
  );

  return (
    <Router>
      {/* Ensure Header receives user info for conditional display (e.g., Logout) */}
      <Header userInfo={userInfo} setUserInfo={setUserInfo} />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/vehicles" element={<VehiclesPage />} />
          <Route path="/compare" element={<ComparePage />} />
          <Route path="/recommend" element={<RecommenderPage />} />
          <Route path="/vehicle/:id" element={<VehicleDetailPage />} />
          
          {/* New Auth Route */}
          {/* <Route path="/login" element={<LoginPage setUserInfo={setUserInfo} />} /> */}
          <Route path="/login" element={<LoginPage setUserInfo={setUserInfo} />} />
            <Route path="/register" element={<RegisterPage setUserInfo={setUserInfo} />} /> {/* NEW ROUTE */}
          {/* REMOVED: <Route path="/admin/insert" element={<AdminInsertPage userInfo={userInfo} />} /> */}
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}

export default App;