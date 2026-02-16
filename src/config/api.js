    const axios = require('axios');

    const api = axios.create({
        baseURL: process.env.API_BASE_URL || 'http://localhost:3001/api',
        timeout: 5000,
        headers: {
            'Content-Type': 'application/json',
            'ngrok-skip-browser-warning': 'true' // WAJIB: Agar tidak kena block halaman warning ngrok
        }
    });

    // Interceptor untuk menyisipkan token dari cookie frontend ke header request backend
    const setupInterceptors = (req) => {
        // Kita akan passing token manual dari controller
    };

    module.exports = api;