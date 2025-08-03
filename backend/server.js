// Directory structure:
// - backend/
// - frontend/

// === BACKEND (Node.js + Express + MongoDB + JWT) ===
// File: backend/server.js

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const app = express();

require('dotenv').config();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/melodymart');

// MODELS
const User = mongoose.model('User', new mongoose.Schema({
  email: String,
  password: String,
}));

const Product = mongoose.model('Product', new mongoose.Schema({
  title: String,
  image: String,
  price: Number,
  category: String,
  description: String,
}));

// MIDDLEWARE
const authenticateToken = (req, res, next) => {
  const token = req.headers['authorization'];
  if (!token) return res.sendStatus(401);
  jwt.verify(token, process.env.JWT_SECRET || 'secret', (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
};

// ROUTES
app.post('/api/register', async (req, res) => {
  const { email, password } = req.body;
  const hashed = await bcrypt.hash(password, 10);
  const user = new User({ email, password: hashed });
  await user.save();
  res.json({ success: true });
});

app.post('/api/login', async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.sendStatus(401);
  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.sendStatus(403);
  const token = jwt.sign({ email: user.email }, process.env.JWT_SECRET || 'secret');
  res.json({ token });
});

app.get('/api/products', async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

app.post('/api/products', authenticateToken, async (req, res) => {
  const product = new Product(req.body);
  await product.save();
  res.json(product);
});

app.listen(5000, () => console.log('Backend running on http://localhost:5000'));