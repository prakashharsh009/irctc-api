require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');

// Validate required environment variables
const requiredEnvVars = ['MONGO_URI', 'PORT', 'JWT_SECRET'];
const missingEnvVars = requiredEnvVars.filter(envVar => !process.env[envVar]);

if (missingEnvVars.length > 0) {
  console.error('❌ Missing required environment variables:', missingEnvVars.join(', '));
  console.error('Please ensure all required environment variables are set in your .env file');
  process.exit(1);
}

const app = express();
app.use(express.json());

// Basic test route
app.get('/status', (req, res) => res.send('working'));

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => {
  console.log('✅ MongoDB Connected');
  const port = process.env.PORT || 3000;
  app.listen(port, () =>
    console.log(`🚆 Server running on port ${port}`)
  );
}).catch(err => {
  // Don't expose connection string details in error
  console.error('❌ MongoDB connection failed. Please check your MONGO_URI configuration.');
  if (process.env.NODE_ENV === 'development') {
    console.error('Development error details:', err.message);
  }
  process.exit(1);
});


//TRAIN MODULE
const trainRoutes = require('./routes/trainRoutes');
app.use('/trains', trainRoutes);

//BOOKING MODULE
const bookingRoutes = require('./routes/bookingRoutes');
app.use('/bookings', bookingRoutes);

//AUTHENTICATION MODULE
const authRoutes = require('./routes/authRoutes');
app.use('/auth', authRoutes);

