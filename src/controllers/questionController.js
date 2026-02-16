const QuestionService = require('../services/questionService');

class QuestionController {
    static async index(req, res) {
        const token = req.cookies.auth_token;
        try {
            const response = await QuestionService.getAll(token);
            res.render('layout/main', {
                title: 'Manage Questions',
                body: '../pages/questions',
                path: '/questions',
                questions: response.data
            });
        } catch (error) {
            res.redirect('/dashboard');
        }
    }

    static async store(req, res) {
        const token = req.cookies.auth_token;
        const { question_text, scheduled_time } = req.body;
        try {
            await QuestionService.create({ question_text, scheduled_time, is_active: true }, token);
            res.redirect('/questions');
        } catch (error) {
            res.send("Error creating question");
        }
    }

    static async destroy(req, res) {
        const token = req.cookies.auth_token;
        try {
            await QuestionService.delete(req.params.id, token);
            res.redirect('/questions');
        } catch (error) {
            res.send("Error deleting question");
        }
    }
}

module.exports = QuestionController;