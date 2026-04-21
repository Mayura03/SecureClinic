# SecureClinic — Secure Medical Appointment System

## Overview
SecureClinic is a secure web application for managing medical appointments. It demonstrates modern web security practices including authentication, authorization, input validation, and security testing.

The system supports multiple user roles and provides a simple frontend UI interacting with a secure backend API.

---

## Features
- User Registration & Login
- JWT-based Authentication
- Role-Based Access Control (Admin & Patient)
- CRUD Operations for Appointments
- Input Validation using express-validator
- Password Hashing using bcrypt
- Security Headers using Helmet
- Rate Limiting to prevent abuse
- Logging using Morgan
- Functional Testing using Mocha, Chai, Supertest
- Security Testing using OWASP ZAP

---

## Application Layers
- **View Layer**: Simple HTML UI (`public/index.html`)
- **Application Layer**: Express.js routes, controllers, middleware
- **Data Layer**: MongoDB with Mongoose

---

## Tech Stack
- Node.js
- Express.js
- MongoDB & Mongoose
- JWT (jsonwebtoken)
- bcryptjs
- express-validator
- Helmet
- Morgan
- Mocha, Chai, Supertest

---

## Installation & Setup

### 1. Clone the repository
```bash
git clone https://github.com/YOUR-USERNAME/SecureClinic.git
cd SecureClinic
2. Install dependencies
npm install
3. Create .env file
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
NODE_ENV=development
4. Run the server
node server.js

Open in browser:

http://localhost:5000
API Endpoints
Authentication
POST /api/auth/register — Register user
POST /api/auth/login — Login user
Appointments
GET /api/appointments — Get appointments
POST /api/appointments — Create appointment
PUT /api/appointments/:id — Update appointment
DELETE /api/appointments/:id — Delete appointment (Admin only)
Security Implementations
Password hashing using bcrypt (10 salt rounds)
JWT-based authentication
Role-based authorization middleware
Input validation & sanitization
Helmet security headers (including CSP)
Rate limiting (100 requests / 15 minutes)
Centralized error handling
CORS restriction
Testing
Functional Testing

Run tests using:

npm test

Includes:

Authentication tests
Authorization tests
CRUD operation tests
Input validation tests
Security Testing

Security testing was performed using OWASP ZAP, and results are included in the appendix folder.

Project Structure
SecureClinic/
├── appendix/
│   └── security-test-results/
├── controllers/
├── middleware/
├── models/
├── public/
├── routes/
├── tests/
├── app.js
├── server.js
└── README.md
Video Demonstration

(Add your YouTube link here)

Appendix

Security testing screenshots and results are available in:

appendix/security-test-results/
Author
Name: MAYURA KANNAPPAN
Student ID: 2429182
Course: M SC Cyber security