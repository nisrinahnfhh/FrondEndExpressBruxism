const express = require('express');
const cookieParser = require('cookie-parser');
const path = require('path');

// Import Routes
const authRoutes = require('./src/routes/auth');
const adminRoutes = require('./src/routes/admin');

const app = express();
const PORT = 3000;

// Middleware Setup
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

// View Engine Setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Auth Middleware (Cek Token)
const authMiddleware = (req, res, next) => {
    if (!req.cookies.auth_token) return res.redirect('/login');
    // Di sini kamu bisa tambahkan logic decode JWT jika ingin data user tersedia global
    next();
};

// Routing
app.use('/', authRoutes); // Login, Logout
app.use('/', authMiddleware, adminRoutes); // Dashboard, Questions (Protected)

// Global Redirect
app.get('/', (req, res) => res.redirect('/dashboard'));

app.listen(PORT, () => {
    console.log(`
    🚀 Frontend ready: http://localhost:${PORT}
    🎨 Theme: Monochrome Elegance
    🌑 Dark Mode: Supported
    `);
});