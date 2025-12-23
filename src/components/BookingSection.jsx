import React from 'react';

const BookingSection = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
  };

  return (
    <div id="book-table" className="form-map"> {/* Fixed ID */}
      <div className="form">
        <h2>Book a Table</h2>
        <form onSubmit={handleSubmit}>
          <input type="text" placeholder="Your Name" required />
          <input type="tel" placeholder="Your phone Number" required />
          <input type="email" placeholder="Your Email" required />
          <select required>
            <option value="">How many person</option>
            <option value="1">01</option>
            <option value="2">02</option>
            <option value="3">03</option>
            <option value="4">04</option>
          </select>
          <input type="date" required />
          <div className="btn1">
            <button type="submit">Book Now</button>
          </div>
        </form>
      </div>
      <div className="map">
        <iframe 
          src="https://www.google.com/maps/embed?pb" 
          title="Location Map"
          width="570" 
          height="370" 
          allowFullScreen="" 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </div>
  );
};

export default BookingSection;