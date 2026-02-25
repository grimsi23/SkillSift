const express = require("express");
const cors = require("cors");
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const paymentRoutes = require('./routes/paymentRoutes');

const database = require("./config/database")
const dotenv = require("dotenv");
// Loading environment variables from .env file
dotenv.config();

const app = express();

//Middleware
app.use(cors());
app.use(express.json());

//Routes
app.use('/auth', authRoutes);
app.use('/user', userRoutes);
app.use('/api/payment', paymentRoutes);

// Connecting to database
database.connect();

// Simple route to test
app.get('/', (req, res) => {
  res.send('Skillsift backend is working!');
});

//Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})