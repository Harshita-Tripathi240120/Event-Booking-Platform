import React, { useState, useEffect } from 'react';
import api from '../api/axios';

const MyBookingsPage = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const BACKEND_URL = 'http://localhost:5001';

  // Helper for image URLs
  const getImageUrl = (imagePath) => {
    if (!imagePath) return null;
    if (imagePath.startsWith('http') || imagePath.startsWith('https')) {
      return imagePath;
    }
    return `${BACKEND_URL}${imagePath}`;
  };

  useEffect(() => {
    const fetchMyBookings = async () => {
      try {
        setLoading(true);
        const { data } = await api.get('/api/bookings/mybookings');
        // Filter out any bookings where the event might have been deleted (event is null)
        const validBookings = data.filter(booking => booking.event);
        setBookings(validBookings);
        setLoading(false);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to fetch bookings');
        setLoading(false);
      }
    };

    fetchMyBookings();
  }, []);

  if (loading) {
    return <div className="text-center p-8 text-gray-600">Loading your bookings...</div>;
  }

  if (error) {
    return <div className="text-center text-red-500 p-8">Error: {error}</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">My Bookings</h1>
      {bookings.length === 0 ? (
        <div className="text-center bg-gray-50 p-12 rounded-lg shadow-sm border border-gray-100">
          <p className="text-gray-600 text-lg">You have no active bookings.</p>
          <p className="text-gray-500 mt-2">Browse events and book your first ticket!</p>
        </div>
      ) : (
        <div className="space-y-6">
          {bookings.map((booking) => {
             const imageUrl = getImageUrl(booking.event.image);
             const placeholder = `https://placehold.co/600x400/6366f1/ffffff?text=${encodeURIComponent(booking.event.title)}`;

             return (
              <div key={booking._id} className="bg-white p-6 rounded-xl shadow-md flex flex-col md:flex-row items-center gap-6 border border-gray-100 transition-shadow hover:shadow-lg">
                
                {/* Event Image */}
                <div className="flex-shrink-0 w-full md:w-48 h-32 overflow-hidden rounded-lg bg-gray-100">
                   <img 
                      src={imageUrl || placeholder}
                      alt={booking.event.title}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                          e.currentTarget.src = placeholder;
                          e.currentTarget.onerror = null;
                      }}
                   />
                </div>

                {/* Booking Details */}
                <div className="flex-grow text-center md:text-left space-y-2">
                  <h2 className="text-2xl font-bold text-indigo-600">{booking.event.title}</h2>
                  <div className="text-gray-600">
                    <p><span className="font-semibold text-gray-800">Venue:</span> {booking.event.venue}</p>
                    <p><span className="font-semibold text-gray-800">Date:</span> {new Date(booking.event.date).toLocaleDateString()}</p>
                    <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-2">
                        <span className="bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full text-sm font-medium">
                            Seats: {booking.seatsBooked}
                        </span>
                        <span className="bg-green-50 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                            Paid: ${booking.amountPaid}
                        </span>
                    </div>
                    <p className="text-xs text-gray-400 mt-2">Booking ID: {booking._id}</p>
                  </div>
                </div>

                {/* QR Code Section */}
                <div className="flex-shrink-0 flex flex-col items-center p-4 bg-gray-50 rounded-xl border border-gray-200">
                  <h3 className="font-bold text-gray-700 mb-2 text-xs uppercase tracking-wider">E-Ticket</h3>
                  {booking.ticketQR ? (
                      <div className="bg-white p-1 rounded-md shadow-sm">
                          <img 
                              src={booking.ticketQR} 
                              alt="Ticket QR Code" 
                              className="w-32 h-32" 
                          />
                      </div>
                  ) : (
                      <div className="w-32 h-32 bg-gray-200 flex items-center justify-center text-xs text-gray-500 rounded-md">
                          No QR Code
                      </div>
                  )}
                  <p className="text-[10px] text-gray-500 mt-2 uppercase tracking-wide">Scan at entry</p>
                </div>

              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MyBookingsPage;