import React from 'react';
import ReactDOM from 'react-dom/client'; // Notice the '/client' for modern React 18+
import './App.css';
import App from './App';

// Get the root element from index.html
const rootElement = document.getElementById('root'); 

// Ensure the root element exists before creating the root
if (rootElement) {
    // Create the React 18+ root
    const root = ReactDOM.createRoot(rootElement);

    // Render the App component
    root.render(
        <React.StrictMode>
            <App />
        </React.StrictMode>
    );
} else {
    // This message helps debug if the 'root' div is missing in index.html
    console.error("Failed to find the root element with id 'root'. Check public/index.html.");
}