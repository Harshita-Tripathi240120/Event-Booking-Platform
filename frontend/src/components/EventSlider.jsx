import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, EffectFade } from 'swiper/modules';
import { Link } from 'react-router-dom';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

const EventSlider = ({ events }) => {
  // Define the base URL for your backend server.
  const BACKEND_URL = 'http://localhost:5001';

  // Helper function to resolve image URLs
  const getImageUrl = (imagePath) => {
    if (!imagePath) return null; // Let the fallback handle it
    if (imagePath.startsWith('http') || imagePath.startsWith('https')) {
      return imagePath;
    }
    return `${BACKEND_URL}${imagePath}`;
  };

  return (
    <div className="rounded-lg overflow-hidden shadow-2xl mb-12 group">
      <Swiper
        modules={[Navigation, Pagination, Autoplay, EffectFade]}
        spaceBetween={0}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        loop={true}
        autoplay={{ 
            delay: 5000, 
            disableOnInteraction: false,
            pauseOnMouseEnter: true // Make it interactive: pause when user hovers
        }}
        effect="fade"
        className="h-[500px]"
      >
        {events.map((event) => {
             const imageUrl = getImageUrl(event.image);
             const placeholder = `https://placehold.co/1200x500/6366f1/ffffff?text=${encodeURIComponent(event.title)}`;

             return (
              <SwiperSlide key={event._id}>
                <Link to={`/event/${event._id}`} className="block w-full h-full relative">
                  <div className="relative h-full w-full">
                    <img
                      src={imageUrl || placeholder}
                      alt={event.title}
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                      onError={(e) => {
                        e.currentTarget.src = placeholder;
                        e.currentTarget.onerror = null;
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80"></div>
                    <div className="absolute bottom-0 left-0 p-8 md:p-12 text-white w-full">
                      <div className="container mx-auto">
                        <span className="inline-block bg-indigo-600 text-white text-xs px-2 py-1 rounded-full mb-3 uppercase tracking-wide">
                            {event.category || 'Event'}
                        </span>
                        <h2 className="text-3xl md:text-5xl font-bold mb-3 leading-tight">{event.title}</h2>
                        <div className="flex items-center text-lg md:text-xl text-gray-200 gap-4">
                            <span>📅 {new Date(event.date).toLocaleDateString()}</span>
                            <span>📍 {event.venue}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </SwiperSlide>
            );
        })}
      </Swiper>
    </div>
  );
};

export default EventSlider;