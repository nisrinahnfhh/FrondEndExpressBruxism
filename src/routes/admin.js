const express = require('express');
const router = express.Router();
const DashboardController = require('../controllers/dashboardController');
// Kita asumsikan QuestionController akan dibuat untuk CRUD pertanyaan
const QuestionController = require('../controllers/questionController'); 
const PatientController = require('../controllers/patientController');

router.get('/dashboard', DashboardController.index);
router.get('/questions', QuestionController.index);
router.post('/questions', QuestionController.store);
router.get('/questions/delete/:id', QuestionController.destroy);

router.get('/patients', PatientController.index);
router.get('/patients/:phone', PatientController.show);

module.exports = router;