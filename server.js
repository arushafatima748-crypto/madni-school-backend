const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.use('/api', require('./routes/authRoutes'));
app.use('/api/admission', require('./routes/admissionRoutes'));
app.use('/api/result', require('./routes/resultRoutes'));
app.use('/api/news', require('./routes/newsRoutes'));
app.use('/api/courses', require('./routes/courseRoutes'));

// Test route
app.get('/', (req, res) => {
    res.send('Madni School Backend is Running! 🚀');
});

// MongoDB connection
mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.log('MongoDB error:', err));

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});