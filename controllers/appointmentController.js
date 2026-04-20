const Appointment = require('../models/Appointment');

exports.createAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.create({ ...req.body, patientId: req.user._id });
    res.status(201).json(appointment);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

exports.getAppointments = async (req, res) => {
  try {
    const query = req.user.role === 'admin' ? {} : { patientId: req.user._id };
    const appointments = await Appointment.find(query);
    res.json(appointments);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

exports.updateAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) return res.status(404).json({ msg: 'Not found' });
    if (req.user.role !== 'admin' && appointment.patientId.toString() !== req.user._id.toString())
      return res.status(403).json({ msg: 'Unauthorized' });

    const updated = await Appointment.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

exports.deleteAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) return res.status(404).json({ msg: 'Not found' });
    if (req.user.role !== 'admin' && appointment.patientId.toString() !== req.user._id.toString())
      return res.status(403).json({ msg: 'Unauthorized' });

    await appointment.deleteOne();
    res.json({ msg: 'Deleted successfully' });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};
