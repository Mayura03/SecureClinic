const express = require('express');
const { body, param, validationResult } = require('express-validator');
const router = express.Router();
const {
  createAppointment,
  getAppointments,
  updateAppointment,
  deleteAppointment
} = require('../controllers/appointmentController');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// All routes require authentication
router.use(authMiddleware);

// Create appointment
router.post(
  '/',
  [
    body('doctor').trim().notEmpty().withMessage('Doctor name is required'),
    body('date').isISO8601().withMessage('Valid date required (YYYY-MM-DD)'),
    body('time').matches(/^([01]\d|2[0-3]):([0-5]\d)$/).withMessage('Valid time required (HH:MM)'),
    body('reason').trim().isLength({ min: 5, max: 500 }).withMessage('Reason must be 5-500 characters')
  ],
  validate,
  createAppointment
);

// Get all appointments
router.get('/', getAppointments);

// Update appointment
router.put(
  '/:id',
  [
    param('id').isMongoId().withMessage('Invalid appointment ID'),
    body('doctor').optional().trim().notEmpty(),
    body('date').optional().isISO8601(),
    body('time').optional().matches(/^([01]\d|2[0-3]):([0-5]\d)$/),
    body('reason').optional().trim().isLength({ min: 5, max: 500 })
  ],
  validate,
  updateAppointment
);

// Delete appointment (admin only)
router.delete(
  '/:id',
  [param('id').isMongoId().withMessage('Invalid appointment ID')],
  validate,
  roleMiddleware('admin'),
  deleteAppointment
);

module.exports = router;
