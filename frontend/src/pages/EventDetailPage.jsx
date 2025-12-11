import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import PaymentModal from '../components/PaymentModal';
import { FaHeart, FaRegHeart } from 'react-icons/fa'; // Import Heart Icons
import Reviews from '../components/Reviews'; // Import Reviews Component

const EventDetailPage = () => {
  const { id: eventId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [ticketCount, setTicketCount] = useState(1);
  const [bookingError, setBookingError] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [bookingLoading, setBookingLoading] = useState(false);
  
  // New state for favorites
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    const fetchEventAndStatus = async () => {
      try {
        setLoading(true);
        // 1. Fetch Event Details
        const { data: eventData } = await api.get(`/api/events/${eventId}`);
        setEvent(eventData);

        // 2. Check if it's already a favorite (only if logged in)
        if (user) {
            const { data: favorites } = await api.get('/api/users/favorites');
            // Check if the current event ID exists in the user's favorites list
            // Note: The backend might return full objects or just IDs depending on population
            const isFav = favorites.some(fav => (fav._id === eventId || fav === eventId));
            setIsFavorite(isFav);
        }
        setLoading(false);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to fetch data');
        setLoading(false);
      }
    };
    fetchEventAndStatus();
  }, [eventId, user]);

  const toggleFavorite = async () => {
      if (!user) {
          navigate('/login');
          return;
      }
      try {
          await api.put(`/api/users/favorites/${eventId}`);
          setIsFavorite(!isFavorite);
      } catch (err) {
          console.error("Failed to toggle favorite");
      }
  };

  const handleBookNowClick = () => {
    if (!user) {
      navigate('/login');
      return;
    }
    setIsModalOpen(true);
  };

  const handlePaymentSuccess = async () => {
    try {
        setBookingLoading(true);
        setBookingError('');
        const bookingData = {
            eventId: event._id,
            seatsBooked: ticketCount,
            amountPaid: event.price * ticketCount
        };
        await api.post('/api/bookings', bookingData);
        setBookingLoading(false);
        setIsModalOpen(false);
        navigate('/my-bookings');
    } catch (err) {
        setBookingError(err.response?.data?.message || 'Booking failed after payment.');
        setBookingLoading(false);
    }
  };

  if (loading) return <p className="text-center p-8">Loading event...</p>;
  if (error) return <p className="text-center text-red-500 p-8">{error}</p>;
  if (!event) return null;

  // Use the event's image or a placeholder banner
  const eventBannerUrl = event.image 
    ? `http://localhost:5001${event.image}` 
    : `https://placehold.co/1200x400/6366f1/ffffff?text=${encodeURIComponent(event.title)}`;

  return (
    <>
      {isModalOpen && (
        <PaymentModal
          event={event}
          ticketCount={ticketCount}
          onPaymentSuccess={handlePaymentSuccess}
          onModalClose={() => setIsModalOpen(false)}
          bookingError={bookingError}
        />
      )}

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-lg overflow-hidden relative">
            {/* Event Banner Section */}
            <img 
              src={eventBannerUrl} 
              alt={`${event.title} banner`} 
              className="w-full h-64 object-cover" 
              onError={(e) => {
                e.currentTarget.src = `https://placehold.co/1200x400/6366f1/ffffff?text=${encodeURIComponent(event.title)}`;
                e.currentTarget.onerror = null;
              }}
            />
            
            {/* Favorite Button Overlay */}
            <button 
                onClick={toggleFavorite}
                className="absolute top-4 right-4 bg-white p-3 rounded-full shadow-lg text-red-500 hover:bg-gray-100 transition duration-300 z-10"
                title={isFavorite ? "Remove from favorites" : "Add to favorites"}
            >
                {isFavorite ? <FaHeart size={24} /> : <FaRegHeart size={24} />}
            </button>

          <div className="p-8">
            <p className="text-indigo-600 font-semibold mb-2">{event.category}</p>
            <h1 className="text-4xl font-bold text-gray-800 mb-6">{event.title}</h1>

            <p className="text-gray-700 mb-8 leading-relaxed">{event.description}</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 text-gray-700 mb-8 border-t pt-6">
              <p><strong className="font-semibold">Venue:</strong> {event.venue}</p>
              <p><strong className="font-semibold">Date:</strong> {new Date(event.date).toLocaleDateString()}</p>
              <p><strong className="font-semibold">Time:</strong> {event.time}</p>
              <p><strong className="font-semibold">Price:</strong> ${event.price} / ticket</p>
              <p className="text-green-600 font-bold"><strong className="font-semibold text-gray-700">Seats Available:</strong> {event.totalSeats - event.bookedSeats}</p>
            </div>
          </div>

          <div className="bg-gray-50 px-8 py-6 border-t border-gray-200">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Book Your Tickets</h2>
            <div className="flex items-center gap-4">
              <label htmlFor="ticketCount" className="font-semibold text-gray-700">Number of Tickets:</label>
              <input
                type="number"
                id="ticketCount"
                min="1"
                max={event.totalSeats - event.bookedSeats}
                value={ticketCount}
                onChange={(e) => setTicketCount(Number(e.target.value))}
                className="w-24 p-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
              />
              <button
                onClick={handleBookNowClick}
                className="bg-indigo-600 text-white font-bold py-2 px-8 rounded-lg hover:bg-indigo-700 transition duration-300 disabled:bg-gray-400 disabled:cursor-not-allowed"
                disabled={bookingLoading || (event.totalSeats - event.bookedSeats === 0)}
              >
                {bookingLoading ? 'Processing...' : 'Book Now'}
              </button>
            </div>
            {event.totalSeats - event.bookedSeats === 0 && <p className="text-red-600 font-semibold mt-3">Sold Out!</p>}
            {bookingError && <p className="text-red-600 font-semibold mt-3">{bookingError}</p>}
          </div>
        </div>

        {/* Add the Reviews Component here, outside the main event card */}
        <div className="max-w-4xl mx-auto mt-8">
            <Reviews eventId={eventId} user={user} />
        </div>
      </div>
    </>
  );
};

export default EventDetailPage;