const Prescription = require('../models/Prescription');
const Appointment = require('../models/Appointment');
const Patient = require('../models/Patient');

exports.getDoctorDashboardData = async (req, res) => {
  try {
    const doctorId = req.user._id;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const tomorrow = new Date();
    tomorrow.setDate(today.getDate() + 1);
    tomorrow.setHours(0, 0, 0, 0);

    const appointmentsToday = await Appointment.countDocuments({
      doctor: doctorId,
      date: { $gte: today, $lt: tomorrow }
    });

    const prescriptionsWritten = await Prescription.countDocuments({ doctor: doctorId });

    const patientsTreated = await Prescription.distinct('patient', { doctor: doctorId });

    const pendingReviews = await Appointment.countDocuments({
      doctor: doctorId,
      status: 'pending'
    });

    const recentActivities = await Prescription.find({ doctor: doctorId })
      .sort({ createdAt: -1 })
      .limit(4)
      .populate('patient', 'name');

    res.json({
      appointmentsToday,
      prescriptionsWritten,
      patientsTreated: patientsTreated.length,
      pendingReviews,
      recentActivities
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching doctor dashboard data', error });
  }
};
