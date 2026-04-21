require('dotenv').config();
const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../app');
const User = require('../models/User');
const Appointment = require('../models/Appointment');

describe('SecureClinic API Tests', function () {
  let patientToken;
  let adminToken;
  let appointmentId;

  before(async function () {
    await mongoose.connect(process.env.MONGO_URI);

    await User.deleteMany({
      email: { $in: ['testpatient@test.com', 'testadmin@test.com', 'new@test.com'] }
    });

    await Appointment.deleteMany({});
  });

  after(async function () {
    await mongoose.connection.close();
  });

  describe('Authentication Tests', function () {
    it('should register a new patient', async function () {
      const res = await request(app)
        .post('/api/auth/register')
        .send({
          name: 'Test Patient',
          email: 'testpatient@test.com',
          password: 'Password123',
          role: 'patient'
        });

      if (res.status !== 201) console.log(res.body);

      if (res.status !== 201) throw new Error(`Expected 201, got ${res.status}`);
      if (!res.body.token) throw new Error('Token not returned');
    });

    it('should register a new admin', async function () {
      const res = await request(app)
        .post('/api/auth/register')
        .send({
          name: 'Test Admin',
          email: 'testadmin@test.com',
          password: 'Password123',
          role: 'admin'
        });

      if (res.status !== 201) console.log(res.body);

      if (res.status !== 201) throw new Error(`Expected 201, got ${res.status}`);
      if (!res.body.token) throw new Error('Token not returned');
    });

    it('should reject duplicate email', async function () {
      const res = await request(app)
        .post('/api/auth/register')
        .send({
          name: 'Duplicate',
          email: 'testpatient@test.com',
          password: 'Password123',
          role: 'patient'
        });

      if (res.status !== 400) console.log(res.body);
      if (res.status !== 400) throw new Error(`Expected 400, got ${res.status}`);
    });

    it('should login and return token', async function () {
      const res = await request(app)
        .post('/api/auth/login')
        .send({
          email: 'testpatient@test.com',
          password: 'Password123'
        });

      if (res.status !== 200) console.log(res.body);

      if (res.status !== 200) throw new Error(`Expected 200, got ${res.status}`);
      if (!res.body.token) throw new Error('Token not returned');

      patientToken = res.body.token;
    });

    it('should login admin', async function () {
      const res = await request(app)
        .post('/api/auth/login')
        .send({
          email: 'testadmin@test.com',
          password: 'Password123'
        });

      if (res.status !== 200) console.log(res.body);

      if (res.status !== 200) throw new Error(`Expected 200, got ${res.status}`);
      adminToken = res.body.token;
    });

    it('should reject wrong password', async function () {
      const res = await request(app)
        .post('/api/auth/login')
        .send({
          email: 'testpatient@test.com',
          password: 'WrongPassword'
        });

      if (res.status !== 400) console.log(res.body);
      if (res.status !== 400) throw new Error(`Expected 400, got ${res.status}`);
    });
  });

  describe('Appointment Tests', function () {
    it('should reject unauthenticated access', async function () {
      const res = await request(app).get('/api/appointments');

      if (res.status !== 401) console.log(res.body);
      if (res.status !== 401) throw new Error(`Expected 401, got ${res.status}`);
    });

    it('should create appointment with valid token', async function () {
      const res = await request(app)
        .post('/api/appointments')
        .set('Authorization', `Bearer ${patientToken}`)
        .send({
          doctor: 'Dr. Smith',
          date: '2025-02-01',
          time: '10:00',
          reason: 'Annual checkup appointment'
        });

      if (res.status !== 201) console.log(res.body);

      if (res.status !== 201) throw new Error(`Expected 201, got ${res.status}`);
      if (!res.body._id) throw new Error('Appointment ID not returned');

      appointmentId = res.body._id;
    });

    it('should get appointments', async function () {
      const res = await request(app)
        .get('/api/appointments')
        .set('Authorization', `Bearer ${patientToken}`);

      if (res.status !== 200) console.log(res.body);
      if (res.status !== 200) throw new Error(`Expected 200, got ${res.status}`);
      if (!Array.isArray(res.body)) throw new Error('Expected array response');
    });

    it('should update own appointment', async function () {
      const res = await request(app)
        .put(`/api/appointments/${appointmentId}`)
        .set('Authorization', `Bearer ${patientToken}`)
        .send({
          reason: 'Updated reason for visit'
        });

      if (res.status !== 200) console.log(res.body);
      if (res.status !== 200) throw new Error(`Expected 200, got ${res.status}`);
    });

    it('should reject patient deleting appointment', async function () {
      const res = await request(app)
        .delete(`/api/appointments/${appointmentId}`)
        .set('Authorization', `Bearer ${patientToken}`);

      if (res.status !== 403) console.log(res.body);
      if (res.status !== 403) throw new Error(`Expected 403, got ${res.status}`);
    });

    it('should allow admin to delete appointment', async function () {
      const res = await request(app)
        .delete(`/api/appointments/${appointmentId}`)
        .set('Authorization', `Bearer ${adminToken}`);

      if (res.status !== 200) console.log(res.body);
      if (res.status !== 200) throw new Error(`Expected 200, got ${res.status}`);
    });
  });

  describe('Input Validation Tests', function () {
    it('should reject invalid email format', async function () {
      const res = await request(app)
        .post('/api/auth/register')
        .send({
          name: 'Test',
          email: 'invalid-email',
          password: 'Password123',
          role: 'patient'
        });

      if (res.status !== 400) console.log(res.body);
      if (res.status !== 400) throw new Error(`Expected 400, got ${res.status}`);
    });

    it('should reject weak password', async function () {
      const res = await request(app)
        .post('/api/auth/register')
        .send({
          name: 'Test',
          email: 'new@test.com',
          password: 'weak',
          role: 'patient'
        });

      if (res.status !== 400) console.log(res.body);
      if (res.status !== 400) throw new Error(`Expected 400, got ${res.status}`);
    });
  });
});