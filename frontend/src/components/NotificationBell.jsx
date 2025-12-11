import React, { useState } from 'react';
import { FaBell } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const NotificationBell = ({ notifications }) => {
  const [isOpen, setIsOpen] = useState(false);

  // Separate personal reminders from general notifications
  const personalNotifications = notifications.filter(n => n.type === 'reminder');
  const generalNotifications = notifications.filter(n => n.type === 'upcoming');

  const unreadCount = notifications.length;

  return (
    <div className="relative">
      <button onClick={() => setIsOpen(!isOpen)} className="relative text-gray-600 hover:text-indigo-600 focus:outline-none">
        <FaBell size={24} />
        {unreadCount > 0 && (
          <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white">
            {unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-80 rounded-lg bg-white shadow-xl z-50 border">
          <div className="p-4 font-bold text-gray-800 border-b">Notifications</div>
          <div className="max-h-96 overflow-y-auto">
            {notifications.length === 0 ? (
              <p className="p-4 text-sm text-gray-500">No new notifications.</p>
            ) : (
              <>
                {/* Personal Reminders Section */}
                {personalNotifications.length > 0 && (
                  <div>
                    <h3 className="p-3 font-semibold text-sm text-gray-600 bg-gray-50">My Reminders</h3>
                    <ul>
                      {personalNotifications.map(notif => (
                        <li key={notif.id} className="border-b hover:bg-gray-100">
                           <Link to={`/event/${notif.eventId}`} className="block p-3">
                              <p className="font-semibold text-gray-800">{notif.title}</p>
                              <p className="text-sm text-gray-600">{notif.message}</p>
                           </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {/* Upcoming Events Section */}
                {generalNotifications.length > 0 && (
                  <div>
                    <h3 className="p-3 font-semibold text-sm text-gray-600 bg-gray-50">Upcoming Events</h3>
                     <ul>
                      {generalNotifications.map(notif => (
                        <li key={notif.id} className="border-b hover:bg-gray-100">
                           <Link to={`/event/${notif.eventId}`} className="block p-3">
                              <p className="font-semibold text-gray-800">{notif.title}</p>
                              <p className="text-sm text-gray-600">{notif.message}</p>
                           </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default NotificationBell;
