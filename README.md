SecureClinic – Secure Web Application

Project Overview:
SecureClinic is a secure web-based healthcare appointment management system designed to demonstrate the principles of secure web application development. The application allows users to register, log in, and manage appointments while ensuring strong protection against common web vulnerabilities.
The primary focus of this project is to design, implement, and validate a secure application by applying best practices aligned with the OWASP Top 10 risks.

Features & Security Objectives:
Core Features
User Registration and Login (Authentication)
Role-Based Access Control (User/Admin)
Appointment Booking (Create, Read, Update, Delete)
Secure API endpoints
Token-based authentication (JWT)
Input validation and error handling

Security Objectives Implemented:
Prevention of SQL/NoSQL Injection
Secure password storage using hashing (bcrypt)
Protection against Cross-Site Scripting (XSS)
Rate limiting to prevent brute-force attacks
Secure HTTP headers using Helmet
Input validation using express-validator
Secure session handling using JSON Web Tokens (JWT)
Environment variable protection using .env

Project Structure:
SecureClinic/
│
├── controllers/        # Business logic (handles request processing)
├── middleware/         # Authentication, validation, security middleware
├── models/             # Database schemas (MongoDB using Mongoose)
├── routes/             # API route definitions
├── tests/              # Security and functional testing files
│
├── app.js              # Main application configuration
├── server.js           # Entry point to start the server
├── .env                # Environment variables (not pushed to GitHub)
├── package.json        # Dependencies and scripts
└── README.md           # Project documentation
Setup and Installation Instructions
🔹 Prerequisites
Node.js (v16 or above)
MongoDB (Local or Atlas)
Git
🔹 Installation Steps
# Clone repository
git clone https://github.com/your-username/SecureClinic.git

# Navigate into project
cd SecureClinic

# Install dependencies
npm install

# Create .env file
touch .env
🔹 Configure Environment Variables

Add the following in .env:

PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
🔹 Run the Application
# Start development server
npm run dev

# OR production
npm start

Usage Guidelines:
Register a new user account
Login using registered credentials
Access dashboard features
Book, update, or delete appointments
Admin users can manage all records

Notes:
Authentication token is required for protected routes
Invalid inputs will be rejected with validation errors
Unauthorized users cannot access restricted endpoints

Security Improvements:
The following security enhancements were implemented:
 Password Hashing: All passwords are encrypted using bcrypt
Input Validation: Prevents malicious inputs and injection attacks
Rate Limiting: Protects against brute-force login attempts
 Secure Headers: Helmet is used to set HTTP security headers
JWT Authentication: Secure session management without storing sessions
 Error Handling: Sensitive system details are not exposed to users
CORS Configuration: Controls cross-origin requests securely
These measures significantly reduce risks identified in the OWASP Top 10.
Testing Process

Tools Used:
Postman – API functionality testing
OWASP ZAP – Vulnerability scanning
Manual testing for authentication and access control

Testing Summary:
No critical vulnerabilities found after fixes
Input validation successfully blocked malicious payloads
Authentication and authorization flows validated
Rate limiting prevented repeated brute-force attempts

Commit History:
This repository maintains a regular and structured commit history, showing:
1.Incremental feature development
2.Security enhancements over time
3.Bug fixes and testing improvements
Each commit message clearly describes the changes made.
Contributions & References:

References:
OWASP (2023). OWASP Top Ten Web Application Security Risks
Node.js Documentation
MongoDB Documentation
Express.js Documentation
Libraries & Tools Used:
Express.js
MongoDB & Mongoose
bcryptjs
jsonwebtoken
helmet
express-validator
express-rate-limit
dotenv

Conclusion:
This project demonstrates how a real-world web application can be developed with security as a core priority, rather than an afterthought. By integrating secure coding practices, testing methodologies, and structured design, SecureClinic provides a strong foundation for building enterprise-level secure applications.