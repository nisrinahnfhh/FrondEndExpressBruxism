const api = require('../config/api');

class PatientService {
    static async getAll(token) {
        const response = await api.get('/patients', {
            headers: { Authorization: `Bearer ${token}` }
        });
        return response.data;
    }

    // Mengambil detail pasien + symptom logs
    static async getDetail(phone, token) {
        // Berdasarkan endpoint yang Anda berikan: /api/admin/stats/count
        // (Pastikan endpoint ini bisa menerima param phone jika ingin spesifik)
        const response = await api.get('/admin/stats/count', {
            headers: { Authorization: `Bearer ${token}` }
        });
        return response.data;
    }
}

module.exports = PatientService;