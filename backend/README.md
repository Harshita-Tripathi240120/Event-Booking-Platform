Event Booking Platform
This is a full-stack event booking platform built with the MERN stack (MongoDB, Express, React, Node.js).

Backend Setup (Part 1)
This folder contains the backend of the application.

Prerequisites
Node.js (v18 or later recommended)

MongoDB Atlas account or a local MongoDB instance.

Installation & Setup
Clone the repository and navigate to the backend folder:

git clone <repository-url>
cd <repository-folder>/backend

Install dependencies:

npm install

Set up environment variables:

Create a file named .env in the backend directory.

Copy the contents of the provided .env file into it.

Important: Replace the placeholder values for MONGO_URI and JWT_SECRET.

Get your MONGO_URI from your MongoDB Atlas dashboard.

Create a strong, unique JWT_SECRET.

Run the server:

For development with auto-reloading:

npm run server

For production:

npm start

The server should now be running on the port specified in your .env file (e.g., http://localhost:5001).

Next Steps:

Building the API routes and controllers for authentication, events, and bookings.