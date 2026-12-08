const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const formRoutes = require('./routes/formRoutes');

dotenv.config();
const app = express();

// Database Connect karein
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api', formRoutes);

app.get('/', (req, res) => {
  res.send('Sufiyan Awan Portfolio Backend is Running!');
});

const PORT = process.env.PORT || 5000;

// Local machine par test karne ke liye (Vercel par ye khud handle hota hai)
if (process.env.NODE_ENV !== 'production') {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

module.exports = app; // <-- Ye line Vercel ke liye BOHOT zaroori hai