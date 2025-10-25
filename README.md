# Clinic Management System API

Backend API for a clinic management system built with Node.js, Express, and MongoDB.

## Features

- Patient management
- Medical records
- Diagnoses
- Appointments scheduling
- Prescription management
- User authentication and authorization
- Activity logging
- Statistics

## Tech Stack

- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- Express Validator
- Bcrypt

## Project Structure

```
src/
├── config/         # Configuration files
├── controllers/    # Request handlers
├── middlewares/    # Custom middlewares
├── models/         # Database models
├── routes/         # API routes
├── services/       # Business logic
├── utils/          # Utility functions
├── app.js          # Express app setup
└── server.js       # Server entry point
```

## Database Models

- Patients
- MedicalRecords
- Diagnoses
- Appointments
- Prescriptions
- PrescriptionItems
- Users
- Stats
- ActivityLogs

## API Endpoints

### Authentication

- `POST /api/users/login` - Login user
- `GET /api/users/profile` - Get current user profile

### Patients

- `GET /api/patients` - Get all patients
- `GET /api/patients/search` - Search patients
- `GET /api/patients/:id` - Get patient by ID
- `POST /api/patients` - Create a new patient
- `PUT /api/patients/:id` - Update a patient
- `PATCH /api/patients/:id/status` - Update patient status
- `DELETE /api/patients/:id` - Delete a patient (Admin only)

### Medical Records

- `GET /api/medical-records/patient/:patientId` - Get medical record by patient ID
- `GET /api/medical-records/:id` - Get medical record by ID
- `POST /api/medical-records` - Create a new medical record
- `PUT /api/medical-records/:id` - Update a medical record
- `DELETE /api/medical-records/:id` - Delete a medical record

### Diagnoses

- `GET /api/diagnoses/patient/:patientId` - Get all diagnoses for a patient
- `GET /api/diagnoses/:id` - Get diagnosis by ID
- `POST /api/diagnoses` - Create a new diagnosis (Doctor only)
- `PUT /api/diagnoses/:id` - Update a diagnosis (Doctor only)
- `DELETE /api/diagnoses/:id` - Delete a diagnosis (Doctor only)

### Appointments

- `GET /api/appointments` - Get all appointments
- `GET /api/appointments/date/:date` - Get appointments for a specific date
- `GET /api/appointments/patient/:patientId` - Get appointments for a patient
- `GET /api/appointments/doctor/:doctorId` - Get appointments for a doctor
- `GET /api/appointments/:id` - Get appointment by ID
- `POST /api/appointments` - Create a new appointment
- `PUT /api/appointments/:id` - Update an appointment
- `PATCH /api/appointments/:id/status` - Update appointment status
- `DELETE /api/appointments/:id` - Delete an appointment

### Prescriptions

- `GET /api/prescriptions` - Get all prescriptions
- `GET /api/prescriptions/patient/:patientId` - Get prescriptions for a patient
- `GET /api/prescriptions/:id` - Get prescription by ID with items
- `POST /api/prescriptions` - Create a new prescription with items (Doctor only)
- `PUT /api/prescriptions/:id` - Update a prescription (Doctor only)
- `PATCH /api/prescriptions/:id/status` - Update prescription status
- `DELETE /api/prescriptions/:id` - Delete a prescription and its items (Doctor only)
- `POST /api/prescriptions/:id/items` - Add item to prescription (Doctor only)
- `PUT /api/prescriptions/items/:itemId` - Update prescription item (Doctor only)
- `DELETE /api/prescriptions/items/:itemId` - Delete prescription item (Doctor only)

### Users

- `GET /api/users` - Get all users (Admin only)
- `GET /api/users/doctors` - Get doctors
- `GET /api/users/:id` - Get user by ID (Admin only)
- `POST /api/users/register` - Register new user (Admin only)
- `PUT /api/users/:id` - Update user (Admin only)
- `PATCH /api/users/:id/password` - Update user password (Self only)
- `DELETE /api/users/:id` - Delete user (Admin only)

### Stats

- `GET /api/stats/latest` - Get latest stats
- `POST /api/stats/generate` - Generate stats for today (Admin only)

### Activity Logs

- `GET /api/activity-logs` - Get activity logs (Admin only)
- `GET /api/activity-logs/user/:userId` - Get user activity logs (Admin only)
- `GET /api/activity-logs/entity/:entityType/:entityId` - Get entity activity logs (Admin only)

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB

### Installation

1. Clone the repository
2. Install dependencies:
   ```
   npm install
   ```
3. Create a `.env` file in the root directory with the following content:
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/clinic
   JWT_SECRET=your_jwt_secret_key
   JWT_EXPIRES_IN=7d
   NODE_ENV=development
   ```
4. Start the server:
   ```
   npm run dev
   ```

### Initial Setup

After starting the server for the first time, you need to create an admin user:

1. Use an API client like Postman to make a POST request to `/api/users/register` with the following body:
   ```json
   {
     "username": "admin",
     "email": "admin@example.com",
     "password": "admin123",
     "fullName": "Admin User",
     "role": "admin"
   }
   ```

## License

This project is licensed under the ISC License.
