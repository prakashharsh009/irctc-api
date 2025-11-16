require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

// Basic test route
app.get('/status', (req, res) => res.send('working'));

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => {
  console.log('✅ MongoDB Connected');
  app.listen(process.env.PORT, () =>
    console.log(`🚆 Server running on port ${process.env.PORT}`)
  );
}).catch(err => console.error('MongoDB connection error:', err));


//TRAIN MODULE
const trainRoutes = require('./routes/trainRoutes');
app.use('/trains', trainRoutes);

//BOOKING MODULE
const bookingRoutes = require('./routes/bookingRoutes');
app.use('/bookings', bookingRoutes);

//AUTHENTICATION MODULE
const authRoutes = require('./routes/authRoutes');
app.use('/auth', authRoutes);

