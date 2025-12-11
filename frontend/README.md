# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


Event Booking Platform - Frontend
This folder contains the frontend of the application, built with React, Vite, and Tailwind CSS.

Prerequisites
Node.js (v18 or later recommended)

The backend server from Part 1 & 2 must be running.

Installation & Setup
Navigate to the frontend folder:
(Assuming you are at the root of the project)

cd frontend

Install dependencies:

npm install

Run the development server:

npm run dev

The React application should now be running on http://localhost:3000.

Project Structure
src/components/: Reusable UI components (e.g., Header, Footer, Buttons).

src/pages/: Main page components that correspond to routes (e.g., HomePage, LoginPage).

src/services/: Functions for making API calls to the backend.

src/context/ or src/store/: For state management (e.g., user authentication state).

Next Steps:

Build out the individual UI components and pages.

Implement API service calls to fetch data from the backend.

Add state management for user authentication.