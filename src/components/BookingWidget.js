import React, { useState } from 'react';
import './BookingWidget.css';

const BookingWidget = () => {
  const [formData, setFormData] = useState({
    checkIn: '',
    checkOut: '',
    guests: '2 guests'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle booking logic here
    alert('Booking functionality would connect to your reservation system');
  };

  return (
    <section className="booking-widget" id="booking">
      <div className="booking-container">
        <form onSubmit={handleSubmit} className="booking-form">
          <div className="booking-fields">
            <div className="booking-field">
              <label className="booking-label">Destination</label>
              <input 
                type="text" 
                className="booking-input" 
                value="MYS Retreat, Kearney" 
                readOnly 
              />
            </div>

            <div className="booking-field">
              <label className="booking-label">Dates</label>
              <div className="booking-dates">
                <input 
                  type="date" 
                  className="booking-input booking-date" 
                  value={formData.checkIn}
                  onChange={(e) => setFormData({...formData, checkIn: e.target.value})}
                  placeholder="Check-in"
                  required
                />
                <span className="booking-separator">—</span>
                <input 
                  type="date" 
                  className="booking-input booking-date" 
                  value={formData.checkOut}
                  onChange={(e) => setFormData({...formData, checkOut: e.target.value})}
                  placeholder="Check-out"
                  required
                />
              </div>
            </div>

            <div className="booking-field">
              <label className="booking-label">Rooms & Guests</label>
              <select 
                className="booking-input"
                value={formData.guests}
                onChange={(e) => setFormData({...formData, guests: e.target.value})}
              >
                <option>1 room, 2 guests</option>
                <option>1 room, 3 guests</option>
                <option>1 room, 4 guests</option>
                <option>2 rooms, 4 guests</option>
              </select>
            </div>
          </div>

          <button type="submit" className="btn-primary booking-btn">
            Find availability
          </button>
        </form>
      </div>
    </section>
  );
};

export default BookingWidget;
