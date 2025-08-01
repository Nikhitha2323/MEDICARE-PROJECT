const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const { getDoctorDashboardData } = require('../controllers/doctorDashboardController');

router.get('/dashboard', authMiddleware, getDoctorDashboardData);

module.exports = router;

