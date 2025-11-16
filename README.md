# IRCTC API

A Node.js/Express REST API for train booking system similar to IRCTC.

## Features

- 🔐 User Authentication (JWT-based)
- 🚆 Train Management
- 🎫 Ticket Booking System
- 👥 Role-based Access Control (User/Admin)
- 📋 Booking Management (View, Cancel)

## Tech Stack

- **Node.js** with **Express.js**
- **MongoDB** with **Mongoose**
- **JWT** for authentication
- **bcryptjs** for password hashing

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Variables

Create a `.env` file in the root directory:

```env
MONGO_URI=your_mongodb_connection_string
PORT=3000
JWT_SECRET=your_super_secret_jwt_key_here
```

### 3. Run the Server

```bash
# Development mode (with nodemon)
npm run dev

# Production mode
npm start
```

## API Endpoints

### Authentication
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login user
- `GET /auth/logout` - Logout user

### Trains
- `GET /trains` - Get all trains
- `GET /trains/:id` - Get train by ID
- `POST /trains` - Create train (Admin only)
- `PUT /trains/:id` - Update train (Admin only)
- `DELETE /trains/:id` - Delete train (Admin only)

### Bookings
- `POST /bookings` - Book a ticket (Authenticated)
- `GET /bookings` - Get all bookings (User: own bookings, Admin: all bookings)
- `GET /bookings/:pnr` - Get booking by PNR (Public)
- `PATCH /bookings/cancel/:pnr` - Cancel booking (Authenticated)

## Project Structure

```
irctc-api/
├── config/              # Configuration files
├── controllers/         # Business logic
│   ├── authController.js
│   ├── bookingController.js
│   └── trainController.js
├── middleware/          # Custom middleware
│   ├── authMiddleware.js
│   └── checkAdmin.js
├── models/              # MongoDB schemas
│   ├── User.js
│   ├── Train.js
│   └── Booking.js
├── routes/              # API routes
│   ├── authRoutes.js
│   ├── bookingRoutes.js
│   └── trainRoutes.js
└── server.js            # Entry point
```

## License

ISC

