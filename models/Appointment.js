const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
  patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  doctor: { type: String, required: true },
  date: { type: String, required: true },
  time: { type: String, required: true },
  reason: { type: String,required: true},
  status: { type: String, enum: ['Booked', 'Completed', 'Cancelled'], default: 'Booked' }
},{timestamps:true});

module.exports = mongoose.model('Appointment', appointmentSchema);
