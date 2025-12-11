import React, { useContext } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const AdminRoute = () => {
    const authContext = useContext(AuthContext);

    // It's crucial to handle the loading state from the context
    if (!authContext || authContext.loading) {
        return <div className="text-center p-8">Loading authentication status...</div>;
    }

    const { user } = authContext;

    // If the user is authenticated and is an admin, render the child routes.
    // Otherwise, redirect them to the login page.
    return user && user.isAdmin ? <Outlet /> : <Navigate to="/login" replace />;
};

export default AdminRoute;

