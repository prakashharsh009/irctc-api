const Booking = require('../models/Booking');
const Train = require('../models/Train');

// Generate random PNR like "PNR5XK3Z7"
function generatePNR() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let pnr = 'PNR';
  for (let i = 0; i < 6; i++) {
    pnr += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return pnr;
}






// Book a ticket
exports.bookSeat = async (req, res) => {

    


  try {
    const { trainId, userName, travelClass, travelDate, fare } = req.body;

    const train = await Train.findById(trainId);
    if (!train) return res.status(404).json({ error: 'Train not found' });

    const classData = train.classSeats[travelClass];
    if (!classData) return res.status(400).json({ error: 'Invalid class' });

    // Find first unbooked seat
    const totalSeats = classData.total;
    const bookedSeats = classData.booked;
    let seatToBook = null;
    for (let i = 1; i <= totalSeats; i++) {
      if (!bookedSeats.includes(i)) {
        seatToBook = i;
        break;
      }
    }

    if (!seatToBook) {
      return res.status(400).json({ error: 'No seats available in this class' });
    }

    // Book the seat
    const newBooking = new Booking({
      pnr: generatePNR(),
      trainId,
      user: req.user.userId, 
      userName,
      travelClass,
      travelDate,
      seatNumber: seatToBook,
      user: req.user.userId, 
      isCancelled: false,
      fare
    });

    // Save booking
    const saved = await newBooking.save();

    // Update train's booked seats
    classData.booked.push(seatToBook);
    await train.save();

    res.status(201).json(saved);
    res.status(201).json({
  message: 'Booking successful',
  pnr: saved.pnr,
  train: train.name,
  trainNumber: train.trainNumber,
  seatNumber: saved.seatNumber,
  travelClass: saved.travelClass,
  fare: saved.fare,
  travelDate: saved.travelDate,
  status: saved.status
});

  } catch (err) {
    // Don't expose internal error details
    res.status(500).json({ error: 'Booking failed. Please try again.' });
  }
};

// Get booking by PNR
exports.getBookingByPNR = async (req, res) => {
  try {
    const { pnr } = req.params;

    const booking = await Booking.findOne({ pnr }).populate('trainId', 'trainNumber name source destination');

    if (!booking) {
      return res.status(404).json({ message: 'No booking found with this PNR' });
    }

    res.json({
      pnr: booking.pnr,
      train: booking.trainId.name,
      trainNumber: booking.trainId.trainNumber,
      from: booking.trainId.source,
      to: booking.trainId.destination,
      seatNumber: booking.seatNumber,
      travelClass: booking.travelClass,
      fare: booking.fare,
      travelDate: booking.travelDate,
      status: booking.status,
      bookedAt: booking.bookedAt,
      isCancelled: booking.isCancelled
    });
  } catch (err) {
    // Don't expose internal error details
    res.status(500).json({ error: 'Failed to retrieve booking. Please try again.' });
  }
};


//Cancel Booking
// exports.cancelBooking = async (req, res) => {
//   try {
//     const { pnr } = req.params;

//     // 1. Find booking
//     const booking = await Booking.findOne({ pnr });
//     if (!booking) return res.status(404).json({ message: 'Booking not found' });

//     if (booking.status === 'CANCELLED') {
//       return res.status(400).json({ message: 'Booking already cancelled' });
//     }

//     // 2. Mark status as CANCELLED
//     booking.status = 'CANCELLED';
//     booking.isCancelled = true;
//     await booking.save();

//     // 3. Remove seat from Train booked array
//     const train = await Train.findById(booking.trainId);
//     const classData = train.classSeats[booking.travelClass];
//     classData.booked = classData.booked.filter(seat => seat !== booking.seatNumber);
//     await train.save();

//     res.json({ message: 'Booking cancelled successfully', pnr });
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };
exports.cancelBooking = async (req, res) => {
  try {
    const { pnr } = req.params;

    // 1. Find booking
    const booking = await Booking.findOne({ pnr });
    if (!booking) return res.status(404).json({ message: 'Booking not found' });

    // 🛑 Prevent already cancelled
    if (booking.status === 'CANCELLED') {
      return res.status(400).json({ message: 'Booking already cancelled' });
    }

    // 🔐 Check access: only admin or the same user can cancel
    if (
      req.user.role !== 'admin' &&
      booking.user.toString() !== req.user.userId
    ) {
      return res.status(403).json({ message: 'You can only cancel your own booking' });
    }

    // 2. Mark status as CANCELLED
    booking.status = 'CANCELLED';
    booking.isCancelled = true;
    await booking.save();

    // 3. Remove seat from Train's booked array
    const train = await Train.findById(booking.trainId);
    const classData = train.classSeats[booking.travelClass];

    classData.booked = classData.booked.filter(seat => seat !== booking.seatNumber);
    await train.save();

    res.json({ message: 'Booking cancelled successfully', pnr });
  } catch (err) {
    // Don't expose internal error details
    res.status(500).json({ error: 'Failed to cancel booking. Please try again.' });
  }
};


//GET ALL BOOKINGS



// exports.getAllBookings = async (req, res) => {
//   try {
//     if (!req.user || !req.user.userId) {
//       return res.status(401).json({ message: "Unauthorized" });
//     }

//     const { cancelled } = req.query;

//     let filter = {};

//     if (cancelled === 'true') {
//       filter.isCancelled = true;
//     } else if (cancelled === 'false') {
//       filter.isCancelled = false;
//     }

//     // Optional: get bookings only for this user
//     // filter.user = req.user.userId;

//     const bookings = await Booking.find(filter);
//     res.json(bookings);

//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };

exports.getAllBookings = async (req, res) => {
  try {
    const { cancelled } = req.query;

    let filter = {};

    if (req.user.role === 'admin') {
      // Admin: no filter unless cancelled query exists
      if (cancelled === 'true') {
        filter.isCancelled = true;
      } else if (cancelled === 'false') {
        filter.isCancelled = false;
      }
    } else {
      // Regular user: filter by user ID
      filter.user = req.user.userId;

      if (cancelled === 'true') {
        filter.isCancelled = true;
      } else if (cancelled === 'false') {
        filter.isCancelled = false;
      }
    }

    const bookings = await Booking.find(filter).populate('trainId');
    res.json(bookings);
  } catch (err) {
    // Don't expose internal error details
    res.status(500).json({ error: 'Failed to retrieve bookings. Please try again.' });
  }
};
