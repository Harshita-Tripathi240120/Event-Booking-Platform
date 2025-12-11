import axios from 'axios';

const api = axios.create({});

// This is an "interceptor". It's a special function that runs
// BEFORE every single API request is sent from your application.
api.interceptors.request.use(
  (config) => {
    // 1. It checks your browser's local storage for your saved user info.
    const userInfo = localStorage.getItem('user')
      ? JSON.parse(localStorage.getItem('user'))
      : null;

    // 2. If it finds your info and a token, it adds the special
    //    'Authorization' header to the request, which acts like a security pass.
    if (userInfo && userInfo.token) {
      config.headers['Authorization'] = `Bearer ${userInfo.token}`;
    }

    // 3. It sends the request, now with the security pass, on to the backend.
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;

