const Appointment = require('../models/Appointment');

exports.createAppointment = async (req, res, next) => {
  try {
    const { doctor, date, time, reason } = req.body;

    const appointment = new Appointment({
      doctor,
      date,
      time,
      reason,
      patientId: req.user.id
    });

    await appointment.save();
    res.status(201).json(appointment);
  } catch (err) {
    next(err);
  }
};

exports.getAppointments = async (req, res, next) => {
  try {
    let appointments;

    if (req.user.role === 'admin') {
      appointments = await Appointment.find();
    } else {
      appointments = await Appointment.find({ patientId: req.user.id });
    }

    res.status(200).json(appointments);
  } catch (err) {
    next(err);
  }
};

exports.updateAppointment = async (req, res, next) => {
  try {
    const appointment = await Appointment.findById(req.params.id);

    if (!appointment) {
      return res.status(404).json({ msg: 'Appointment not found' });
    }

    // Only owner or admin can update
    if (
      req.user.role !== 'admin' &&
      appointment.patientId.toString() !== req.user.id
    ) {
      return res.status(403).json({ msg: 'Access denied' });
    }

    const { doctor, date, time, reason } = req.body;

    if (doctor !== undefined) appointment.doctor = doctor;
    if (date !== undefined) appointment.date = date;
    if (time !== undefined) appointment.time = time;
    if (reason !== undefined) appointment.reason = reason;

    await appointment.save();
    res.status(200).json(appointment);
  } catch (err) {
    next(err);
  }
};

exports.deleteAppointment = async (req, res, next) => {
  try {
    const appointment = await Appointment.findById(req.params.id);

    if (!appointment) {
      return res.status(404).json({ msg: 'Appointment not found' });
    }

    await Appointment.findByIdAndDelete(req.params.id);
    res.status(200).json({ msg: 'Appointment deleted successfully' });
  } catch (err) {
    next(err);
  }
};