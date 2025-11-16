const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const checkAdmin = require('../middleware/checkAdmin');

const { 
  bookSeat, 
  getBookingByPNR, 
  cancelBooking,
  getAllBookings
} = require('../controllers/bookingController');

// 🔐 Admin-only route to view all bookings (place this BEFORE /:pnr)
router.get('/admin/bookings', auth, checkAdmin, getAllBookings);
//router.get('/admin/bookings', auth, getAllBookings);

// ✅ Book a seat (Protected)
router.post('/', auth, bookSeat);

// ✅ Cancel booking by PNR (Protected)
router.patch('/cancel/:pnr', auth, cancelBooking);

// ✅ Get all bookings for logged-in user (Protected)
router.get('/', auth, getAllBookings);
//router.get('/admin/bookings', auth, getAllBookings);


// ✅ Get booking by PNR (Public - dynamic route should be last)
router.get('/:pnr', getBookingByPNR);

module.exports = router;
