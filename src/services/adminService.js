// const api = require('../config/api');

// class AdminService {
//     static async login(username, password) {
//     try {
//         const response = await api.post('/admin/login', { username, password });
//         return response.data;
//     } catch (error) {
//         // Log detail error ke terminal nodejs Anda
//         if (error.response) {
//             console.error("Backend Error:", error.response.status, error.response.data);
//             throw error.response.data;
//         } else if (error.request) {
//             console.error("No Response from Ngrok. Check if Ngrok is still active.");
//             throw new Error('Server Ngrok tidak merespon');
//         } else {
//             console.error("Request Error:", error.message);
//             throw new Error('Service Unavailable');
//         }
//     }
// }

//     static async getPatients(token) {
//         try {
//             const response = await api.get('/patients', {
//                 headers: { Authorization: `Bearer ${token}` }
//             });
//             return response.data;
//         } catch (error) {
//             return { success: false, data: [] };
//         }
//     }
    
//     // Stats endpoint (berdasarkan JSON stats/count)
//     static async getStats(token) {
//          try {
//             const response = await api.get('/admin/stats/count', {
//                 headers: { Authorization: `Bearer ${token}` }
//             });
//             return response.data;
//         } catch (error) {
//             return { success: false, data: null };
//         }
//     }
// }

// module.exports = AdminService;
const api = require('../config/api');

class AdminService {
    static async login(username, password) {
        try {
            const response = await api.post('/admin/login', { username, password });
            return response.data;
        } catch (error) {
            this._handleError(error);
        }
    }

    static async getPatients(token) {
        try {
            const response = await api.get('/patients', {
                headers: { Authorization: `Bearer ${token}` }
            });
            return response.data;
        } catch (error) {
            console.error("Fetch Patients Error:", error.message);
            return { success: false, data: [] };
        }
    }

    static async getStats(token) {
        try {
            const response = await api.get('/admin/stats/count', {
                headers: { Authorization: `Bearer ${token}` }
            });
            return response.data;
        } catch (error) {
            console.error("Fetch Stats Error:", error.message);
            return { success: false, data: null };
        }
    }

    // Helper private untuk error handling yang lebih rapi
    static _handleError(error) {
        if (error.response) {
            console.error("Backend Error:", error.response.status, error.response.data);
            throw error.response.data;
        } else if (error.request) {
            throw new Error('Server tidak merespon (Ngrok/Backend Down)');
        } else {
            throw new Error(error.message);
        }
    }
}

module.exports = AdminService;