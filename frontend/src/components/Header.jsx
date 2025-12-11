import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import NotificationBell from './NotificationBell'; // Import the new component

// Accept notifications as a prop to pass down to the bell
const Header = ({ notifications = [] }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="bg-white shadow-md">
      <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-indigo-600">
          Evently
        </Link>
        <div className="flex items-center space-x-4">
          {user ? (
            <>
              {/* Add the NotificationBell to the header */}
              <NotificationBell notifications={notifications} />
              
              <div className="hidden md:block">
                <span className="text-gray-700">Welcome, {user.name.split(' ')[0]}</span>
                <Link to="/my-bookings" className="text-gray-700 hover:text-indigo-600 ml-4">My Bookings</Link>
                {user.isAdmin && (
                  <Link to="/admin/dashboard" className="text-gray-700 hover:text-indigo-600 ml-4">Admin</Link>
                )}
              </div>

              <button
                onClick={handleLogout}
                className="bg-indigo-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-indigo-700"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-gray-700 hover:text-indigo-600">Login</Link>
              <Link to="/register" className="bg-indigo-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-indigo-700">
                Register
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Header;

