import React from 'react'
import { useNavigate } from 'react-router-dom'
import { venues } from '../data/venues'

const Venues = () => {
  const navigate = useNavigate()

  return (
    <div className="p-6 grid md:grid-cols-3 gap-6">
      {venues.map(v => (
        <div key={v.id} className="shadow rounded overflow-hidden hover:scale-105 transition">
          <img src={v.image} className="w-full h-48 object-cover" />

          <div className="p-4">
            <h2 className="text-xl font-bold">{v.name}</h2>
            <p className="text-gray-600">{v.city}</p>
            <p className="font-semibold">₹{v.price}</p>

            <button
              onClick={() => navigate(`/book/${v.id}`)}
              className="mt-3 w-full bg-purple-600 text-white py-2 rounded"
            >
              Book Now
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default Venues