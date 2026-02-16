const api = require('../config/api');

class QuestionService {
    static async getAll(token) {
        try {
            const response = await api.get('/question', {
                headers: { Authorization: `Bearer ${token}` }
            });
            return response.data;
        } catch (error) {
            return { success: false, data: [] };
        }
    }

    static async create(data, token) {
        return await api.post('/question', data, {
            headers: { Authorization: `Bearer ${token}` }
        });
    }

    static async delete(id, token) {
        return await api.delete(`/question/${id}`, {
            headers: { Authorization: `Bearer ${token}` }
        });
    }
}

module.exports = QuestionService;