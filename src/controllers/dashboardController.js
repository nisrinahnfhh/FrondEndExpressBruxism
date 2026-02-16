const AdminService = require('../services/adminService');
const QuestionService = require('../services/questionService');

class DashboardController {
    static async index(req, res) {
        const token = req.cookies.auth_token;
        if (!token) return res.redirect('/login');

        try {
            // Parallel fetching untuk performa
            const [patientsRes, questionsRes] = await Promise.all([
                AdminService.getPatients(token),
                QuestionService.getAll(token)
            ]);

            res.render('layout/main', {
                title: 'Dashboard',
                body: '../pages/dashboard',
                path: '/dashboard',
                user: req.user, // Diset via middleware
                stats: {
                    totalPatients: patientsRes.data.length,
                    activeQuestions: questionsRes.data.filter(q => q.is_active).length
                },
                patients: patientsRes.data,
                questions: questionsRes.data
            });
        } catch (err) {
            console.error(err);
            res.render('pages/error', { message: 'Failed to load dashboard' });
        }
    }
}

module.exports = DashboardController;

// const AdminService = require('../services/adminService');
// const QuestionService = require('../services/questionService');

// class DashboardController {
//     static async index(req, res) {
//         const token = req.cookies.auth_token;
//         if (!token) return res.redirect('/login');

//         try {
//             // Parallel fetching untuk performa
//             const [patientsRes, questionsRes] = await Promise.all([
//                 AdminService.getPatients(token),
//                 QuestionService.getAll(token)
//             ]);

//             const patientsData = patientsRes.data || [];
//             const questionsData = questionsRes.data || [];

//             // --- LOGIKA DATA CHART (7 HARI TERAKHIR) ---
//             const chartLabels = [];
//             const chartValues = [];
//             const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

//             for (let i = 6; i >= 0; i--) {
//                 const date = new Date();
//                 date.setDate(date.getDate() - i);
                
//                 // Format label (Misal: "Mon")
//                 chartLabels.push(days[date.getDay()]);

//                 // Hitung jumlah pasien yang terdaftar di tanggal ini
//                 const count = patientsData.filter(p => {
//                     const pDate = new Date(p.createdAt);
//                     return pDate.toDateString() === date.toDateString();
//                 }).length;

//                 chartValues.push(count);
//             }
//             // --------------------------------------------

//             res.render('layout/main', {
//                 title: 'Dashboard',
//                 body: '../pages/dashboard',
//                 path: '/dashboard',
//                 user: req.user,
//                 stats: {
//                     totalPatients: patientsData.length,
//                     activeQuestions: questionsData.filter(q => q.is_active).length
//                 },
//                 // Kirim data chart ke view
//                 chartData: {
//                     labels: chartLabels,
//                     values: chartValues
//                 },
//                 // Ambil 5 pasien terbaru saja untuk tabel agar rapi
//                 patients: patientsData.slice(0, 5),
//                 questions: questionsData
//             });
//         } catch (err) {
//             console.error("Dashboard Error:", err);
//             res.render('pages/error', { message: 'Failed to load dashboard' });
//         }
//     }
// }

// module.exports = DashboardController;