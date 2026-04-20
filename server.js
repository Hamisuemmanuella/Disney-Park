require('dotenv').config();
const express = require('express');
const path = require('path');

const mongoose = require('mongoose');
const cors = require('cors');
const { rateLimit } = require('express-rate-limit');
const Message = require('./models/Message');

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));

// Middleware
app.use(cors());
app.use(express.json()); // Parsing JSON bodies

// Serve static files from the 'public' folder
app.use(express.static(path.join(__dirname, 'public')));


// Rate limiting for contact form
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // Limit each IP to 5 requests per windowMs
  message: { error: 'Too many requests from this IP, please try again later.' }
});

// POST: Submit a new contact message
app.post('/api/contact', contactLimiter, async (req, res) => {
  try {
    const { fullName, email, phone, message } = req.body;

    // Basic Validation
    if (!fullName || !email || !message) {
      return res.status(400).json({ error: 'Please provide all required fields (Name, Email, Message).' });
    }

    // Email format validation
    const emailRegex = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: 'Please provide a valid email address.' });
    }

    const newMessage = new Message({
      fullName,
      email,
      phone,
      message
    });

    await newMessage.save();

    res.status(201).json({ success: 'Message saved successfully!' });
  } catch (error) {
    console.error('Error saving message:', error);
    res.status(500).json({ error: 'Internal server error. Please try again later.' });
  }
});

// GET: Retrieve all messages (Admin access only)
app.get('/api/messages', async (req, res) => {
  try {
    // Check for admin secret key in headers
    const authHeader = req.headers['authorization'];
    if (!authHeader || authHeader !== `Bearer ${process.env.ADMIN_SECRET_KEY}`) {
      return res.status(401).json({ error: 'Unauthorized access' });
    }

    // Fetch messages sorted by newest first
    const messages = await Message.find().sort({ timestamp: -1 });

    res.status(200).json(messages);
  } catch (error) {
    console.error('Error fetching messages:', error);
    res.status(500).json({ error: 'Internal server error.' });
  }
});

// Serve index.html for all other routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});


// Start Server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
