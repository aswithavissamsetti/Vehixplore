import React from 'react';

const VehicleCard = ({ vehicle }) => {
  const renderStars = (rating) => {
    let stars = '';
    // Since all ratings are 0 in your sample data, this will show 5 empty stars (☆☆☆☆☆)
    for (let i = 0; i < 5; i++) {
      stars += i < rating ? '★' : '☆';
    }
    return stars;
  };

  // FIX: Use the first item in the 'images' array for the card display
  const imageUrl = vehicle.images && vehicle.images.length > 0 ? vehicle.images[0] : 'https://via.placeholder.com/300x200?text=No+Image';

  return (
    <div className="vehicle-card">
      {/* Use the fixed imageUrl */}
      <img src={imageUrl} alt={vehicle.name} className="card-img" /> 
      <div className="card-body">
        <h3 className="card-title">{vehicle.name} ({vehicle.brand})</h3>
        {/* Display Price and Type */}
        <p>Price: ₹{vehicle.price.toLocaleString('en-IN')}</p>
        <p>Type: {vehicle.type}</p> 
        <p className="card-rating">{renderStars(vehicle.rating)}</p>
      </div>
    </div>
  );
};

export default VehicleCard;