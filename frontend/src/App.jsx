import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';

// Layout Components
import Header from './components/Header';
import Footer from './components/Footer';

// Page Components
import HomePage from './pages/HomePage';
import EventDetailPage from './pages/EventDetailPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import MyBookingsPage from './pages/MyBookingsPage';

// Admin Page Components
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import EventListPage from './pages/admin/EventListPage';
import UserListPage from './pages/admin/UserListPage';
import EventEditPage from './pages/admin/EventEditPage';

// Route Protection Components
import ProtectedRoute from './components/ProtectedRoute';
import AdminRoute from './components/AdminRoute';

function App() {
  // 1. Create the state for notifications here in the parent component.
  const [notifications, setNotifications] = useState([]);

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* 2. Pass the notifications array down to the Header to be displayed. */}
      <Header notifications={notifications} />
      <main className="flex-grow container mx-auto px-4 py-8">
        <Routes>
          {/* Public Routes */}
          {/* 3. Pass the function to update notifications down to the HomePage. */}
          <Route path="/" element={<HomePage setNotifications={setNotifications} />} />
          <Route path="/event/:id" element={<EventDetailPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Protected User Routes */}
          <Route path="" element={<ProtectedRoute />}>
            <Route path="/my-bookings" element={<MyBookingsPage />} />
          </Route>

          {/* Protected Admin Routes */}
          <Route path="/admin" element={<AdminRoute />}>
            <Route path="dashboard" element={<AdminDashboardPage />} />
            <Route path="events" element={<EventListPage />} />
            <Route path="users" element={<UserListPage />} />
            <Route path="event/create" element={<EventEditPage />} />
            <Route path="event/:id/edit" element={<EventEditPage />} />
          </Route>
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;

