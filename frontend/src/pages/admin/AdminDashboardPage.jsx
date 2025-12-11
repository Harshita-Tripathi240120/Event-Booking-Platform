import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

const AdminDashboardPage = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        const { data } = await api.get('/api/admin/stats');
        setStats(data);
        setLoading(false);
      } catch (err) {
        setError(err.response?.data?.message || 'An error occurred');
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) return <div className="text-center p-8">Loading dashboard...</div>;
  if (error) return <div className="text-center p-8 text-red-500">Error: {error}</div>;

  // Colors for the Pie Chart
  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];

  return (
    <div className="bg-gray-50 min-h-full p-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Admin Dashboard</h1>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-indigo-500">
          <h2 className="text-sm font-semibold text-gray-500 uppercase">Total Users</h2>
          <p className="text-3xl font-bold text-gray-800 mt-2">{stats?.users}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-teal-500">
          <h2 className="text-sm font-semibold text-gray-500 uppercase">Total Events</h2>
          <p className="text-3xl font-bold text-gray-800 mt-2">{stats?.events}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-amber-500">
          <h2 className="text-sm font-semibold text-gray-500 uppercase">Total Bookings</h2>
          <p className="text-3xl font-bold text-gray-800 mt-2">{stats?.bookings}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-green-500">
          <h2 className="text-sm font-semibold text-gray-500 uppercase">Total Revenue</h2>
          <p className="text-3xl font-bold text-gray-800 mt-2">${stats?.totalRevenue?.toFixed(2)}</p>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Bar Chart: Bookings per Day */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-bold text-gray-800 mb-6">Bookings (Last 7 Days)</h2>
          <div className="h-80 w-full">
            {stats?.bookingsChart && stats.bookingsChart.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={stats.bookingsChart}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="_id" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="bookings" name="Bookings" fill="#8884d8" />
                  <Bar dataKey="revenue" name="Revenue ($)" fill="#82ca9d" />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-center text-gray-500 mt-20">No booking data available.</p>
            )}
          </div>
        </div>

        {/* Pie Chart: Revenue by Category */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-bold text-gray-800 mb-6">Revenue by Category</h2>
          <div className="h-80 w-full">
            {stats?.categoryChart && stats.categoryChart.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={stats.categoryChart}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="revenue"
                    nameKey="_id"
                  >
                    {stats.categoryChart.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => `$${value}`} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-center text-gray-500 mt-20">No category data available.</p>
            )}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Quick Actions</h2>
        <div className="flex flex-wrap gap-4">
          <Link to="/admin/event/create" className="bg-indigo-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-indigo-700 transition duration-300">
            Create New Event
          </Link>
          <Link to="/admin/events" className="bg-white text-indigo-600 border border-indigo-600 font-bold py-3 px-6 rounded-lg hover:bg-indigo-50 transition duration-300">
            Manage Events
          </Link>
          <Link to="/admin/users" className="bg-white text-teal-600 border border-teal-600 font-bold py-3 px-6 rounded-lg hover:bg-teal-50 transition duration-300">
            Manage Users
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboardPage;