import React from 'react'

const Bookings = () => {
  const bookings = JSON.parse(localStorage.getItem("bookings")) || []

  return (
    <div className="p-5">
      <h2 className="text-2xl font-bold">My Bookings</h2>

      {bookings.map((b, i) => (
        <div key={i} className="border p-3 mt-2">
          <p>{b.venue.name}</p>
          <p>Guests: {b.guests}</p>
          <p>Total: ₹{b.total}</p>
        </div>
      ))}
    </div>
  )
}

export default Bookings