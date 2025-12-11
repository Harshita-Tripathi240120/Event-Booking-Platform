import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import EventSlider from '../components/EventSlider';
const HomePage = ({ setNotifications }) => {
  const [events, setEvents] = useState([]);
  const [upcomingEvents, setUpcomingEvents] = useState([]);
  const [pastEvents, setPastEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { user } = useAuth();
  // Search States
  const [keyword, setKeyword] = useState('');
  const [category, setCategory] = useState('');
  const [date, setDate] = useState('');
  // Function to fetch events, accepting optional search parameters
  const fetchEvents = async (searchParams = {}) => {
    try {
      setLoading(true);
      // Construct query string from search params
      const params = new URLSearchParams(searchParams).toString();
      const { data: eventsData } = await api.get(`/api/events?${params}`);
      
      const now = new Date();
      now.setHours(0, 0, 0, 0); 
      
      const upcoming = [];
      const past = [];
      eventsData.forEach(event => {
        if (new Date(event.date) >= now) {
          upcoming.push(event);
        } else {
          past.push(event);
        }
      });
      setUpcomingEvents(upcoming);
      setPastEvents(past);
      
      // Only generate notifications on the initial load (when no search is active)
      if (Object.keys(searchParams).length === 0) {
          let bookingsData = [];
          if (user) {
            const { data } = await api.get('/api/bookings/mybookings');
            bookingsData = data;
          }
          generateNotifications(eventsData, bookingsData);
      }
      setLoading(false);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch data');
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchEvents(); // Initial fetch without search params
  }, [user]); 
  const handleSearch = (e) => {
      e.preventDefault();
      // Call fetchEvents with the current search state
      fetchEvents({ keyword, category, date });
  };
  const generateNotifications = (allEvents, myBookings) => {
        const newNotifications = [];
        const now = new Date();
        const sevenDaysFromNow = new Date(new Date().setDate(now.getDate() + 7));
        allEvents.forEach(event => {
            const eventDate = new Date(event.date);
            if (eventDate > now && eventDate <= sevenDaysFromNow) {
                newNotifications.push({
                    id: `upcoming-${event._id}`,
                    type: 'upcoming',
                    title: event.title,
                    message: `This event is happening soon!`,
                    eventId: event._id
                });
            }
        });
        myBookings.forEach(booking => {
            if (booking.event) {
                const eventDate = new Date(booking.event.date);
                if (eventDate > now && eventDate <= sevenDaysFromNow) {
                    newNotifications.push({
                        id: `reminder-${booking._id}`,
                        type: 'reminder',
                        title: `Reminder: ${booking.event.title}`,
                        message: `You have a booking for this event.`,
                        eventId: booking.event._id
                    });
                }
            }
        });
        setNotifications(newNotifications);
    };
return (
    <div>
      {/* Hero Slider */}
      {upcomingEvents.length > 0 && !loading && (
        <EventSlider events={upcomingEvents} />
      )}
      {/* Search Bar Section */}
{loading && <div className="text-center p-8">Loading events...</div>}
      {error && <div className="text-center text-red-500 p-8">{error}</div>}
      {!loading && !error && (
        <>
            <h1 className="text-3xl font-bold text-gray-800 mb-6">Upcoming Events</h1>
            {upcomingEvents.length === 0 ? (
                <p className="text-gray-600 mb-8">No upcoming events found matching your criteria.</p>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                {upcomingEvents.map((event) => (
                    <Link to={`/event/${event._id}`} key={event._id} className="group block bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300">
                    <div className="h-48 overflow-hidden">
                        <img
                        src={event.image ? `${api.defaults.baseURL || ''}${event.image}` : `https://placehold.co/600x400/6366f1/ffffff?text=${encodeURIComponent(event.title)}`}
                        alt={event.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        onError={(e) => {
                            e.currentTarget.src = `https://placehold.co/600x400/6366f1/ffffff?text=${encodeURIComponent(event.title)}`;
                            e.currentTarget.onerror = null;
                        }}
                        />
                    </div>
                    <div className="p-6">
                        <h2 className="text-xl font-bold text-gray-800 mb-2 truncate">{event.title}</h2>
                        <p className="text-gray-600 mb-2">{new Date(event.date).toLocaleDateString()}</p>
                        <p className="text-gray-500 text-sm">{event.venue}</p>
                    </div>
                    </Link>
                ))}
                </div>
            )}
            {pastEvents.length > 0 && (
                <div>
                <h2 className="text-3xl font-bold text-gray-800 mb-6 border-b pb-4">Past Events</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {pastEvents.map((event) => (
                    <div key={event._id} className="group block bg-white rounded-lg shadow-lg overflow-hidden opacity-70">
                        <div className="h-48 overflow-hidden">
                        <img
                            src={event.image ? `${api.defaults.baseURL || ''}${event.image}` : `https://placehold.co/600x400/cccccc/ffffff?text=${encodeURIComponent(event.title)}`}
                            alt={event.title}
                            className="w-full h-full object-cover grayscale"
                            onError={(e) => {
                                e.currentTarget.src = `https://placehold.co/600x400/cccccc/ffffff?text=${encodeURIComponent(event.title)}`;
                                e.currentTarget.onerror = null;
                            }}
                        />
                        </div>
                        <div className="p-6">
                        <h2 className="text-xl font-bold text-gray-600 mb-2 truncate">{event.title}</h2>
                        <p className="text-gray-500 mb-2">{new Date(event.date).toLocaleDateString()}</p>
                        <p className="text-gray-400 text-sm">{event.venue}</p>
                        </div>
                    </div>
                    ))}
                </div>
                </div>
            )}
        </>
      )}
    </div>
  );
};
export default HomePage;