const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors()); // Lets React talk to this API
app.use(express.json()); // Lets us read JSON data from React

// Connect to MongoDB Atlas
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB successfully connected!"))
    .catch((err) => console.log("Database connection failed:", err));

// A simple test route
app.get('/', (req, res) => {
    res.send('API is running...');
});

const orderRoutes = require('./routes/orderRoutes');
app.use('/api/orders', orderRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
