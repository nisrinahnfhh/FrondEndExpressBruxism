const PatientService = require('../services/patientService');

class PatientController {
    static async index(req, res) {
        const token = req.cookies.auth_token;
        try {
            const response = await PatientService.getAll(token);
            res.render('layout/main', {
                title: 'Patients List',
                body: '../pages/patients',
                path: '/patients',
                patients: response.data
            });
        } catch (error) {
            res.redirect('/dashboard');
        }
    }

    static async show(req, res) {
        const token = req.cookies.auth_token;
        try {
            const response = await PatientService.getDetail(req.params.phone, token);
            res.render('layout/main', {
                title: 'Patient Detail',
                body: '../pages/patient-detail',
                path: '/patients',
                patient: response.data // Berisi symptomlogs
            });
        } catch (error) {
            res.redirect('/patients');
        }
    }
}

module.exports = PatientController;