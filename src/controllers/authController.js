const AdminService = require('../services/adminService');

class AuthController {
    // Render Halaman Login
    static loginPage(req, res) {
        // Jika sudah ada token, lempar ke dashboard
        if (req.cookies.auth_token) {
            return res.redirect('/dashboard');
        }
        
        res.render('pages/login', { 
            layout: false, // Login page tidak pakai layout utama (sidebar/header)
            error: null 
        });
    }

    // Proses Login
    static async login(req, res) {
        const { username, password } = req.body;

        try {
            // Panggil Service
            const response = await AdminService.login(username, password);

            if (response.success && response.token) {
                // Set Cookie (HttpOnly agar aman dari XSS)
                // MaxAge: 1 hari (dalam miliseconds)
                res.cookie('auth_token', response.token, { 
                    httpOnly: true, 
                    secure: process.env.NODE_ENV === 'production',
                    maxAge: 24 * 60 * 60 * 1000 
                });

                return res.redirect('/dashboard');
            } else {
                throw new Error('Login failed');
            }

        } catch (error) {
            console.error('Login Error:', error);
            res.render('pages/login', { 
                layout: false,
                error: 'Username atau Password salah.' 
            });
        }
    }

    // Proses Logout
    static logout(req, res) {
        res.clearCookie('auth_token');
        res.redirect('/login');
    }
}

module.exports = AuthController;