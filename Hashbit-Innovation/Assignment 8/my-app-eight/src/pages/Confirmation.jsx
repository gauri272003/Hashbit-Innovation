import React from 'react';

const Confirmation = () => {
  const booking = JSON.parse(localStorage.getItem('booking'));
  const bookingId = Math.floor(100000 + Math.random() * 900000); // Random 6-digit ID

  return (
    <div style={{ marginLeft: '600px',padding: '20px' }}>
      <h2>Seat Booked Successfully!</h2>
      <p><strong>Booking ID:</strong> {bookingId}</p>
      <p><strong>Name:</strong> {booking.name}</p>
      <p><strong>Email:</strong> {booking.email}</p>
      <p><strong>Mobile:</strong> {booking.mobile}</p>
    </div>
  );
};

export default Confirmation;