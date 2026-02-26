import React from 'react';
import './Amenities.css';

const Amenities = () => {
  const amenities = [
    'White sand beach on Himbury Lake',
    'Fire pit at every site with picnic table',
    'Access to modern washrooms & showers',
    'Lake activities: swimming, fishing, kayaking',
    'Miles of scenic hiking trails',
    'General store with essentials & camping supplies'
  ];

  return (
    <section className="amenities">
      <div className="container">
        <h2 className="section-title">What's included</h2>
        <div className="amenities-list">
          {amenities.map((amenity, index) => (
            <div key={index} className="amenity-item">
              {amenity}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Amenities;
