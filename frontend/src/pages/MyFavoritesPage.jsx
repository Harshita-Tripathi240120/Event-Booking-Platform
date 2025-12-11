import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import { FaHeart } from 'react-icons/fa';

const MyFavoritesPage = () => {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchFavorites = async () => {
      try {
        setLoading(true);
        const { data } = await api.get('/api/users/favorites');
        setFavorites(data);
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch favorites');
        setLoading(false);
      }
    };
    fetchFavorites();
  }, []);

  const removeFavorite = async (eventId) => {
      try {
          await api.put(`/api/users/favorites/${eventId}`);
          setFavorites(favorites.filter(event => event._id !== eventId));
      } catch (err) {
          alert("Could not remove favorite");
      }
  };

  if (loading) return <div className="text-center p-8">Loading favorites...</div>;
  if (error) return <div className="text-center text-red-500 p-8">{error}</div>;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">My Favorites</h1>
      {favorites.length === 0 ? (
        <div className="text-center bg-gray-50 p-12 rounded-lg">
          <p className="text-gray-600">You haven't saved any events yet.</p>
          <Link to="/" className="text-indigo-600 hover:underline mt-2 inline-block">Browse Events</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {favorites.map((event) => (
            <div key={event._id} className="bg-white rounded-lg shadow-lg overflow-hidden relative">
               <button 
                  onClick={() => removeFavorite(event._id)}
                  className="absolute top-2 right-2 bg-white p-2 rounded-full shadow-md text-red-500 hover:bg-gray-100"
                  title="Remove from favorites"
               >
                   <FaHeart />
               </button>
              <Link to={`/event/${event._id}`}>
                <img
                  src={event.image ? `http://localhost:5001${event.image}` : `https://placehold.co/600x400/6366f1/ffffff?text=${encodeURIComponent(event.title)}`}
                  alt={event.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h2 className="text-xl font-bold text-gray-800 mb-2 truncate">{event.title}</h2>
                  <p className="text-gray-600">{new Date(event.date).toLocaleDateString()}</p>
                </div>
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyFavoritesPage;