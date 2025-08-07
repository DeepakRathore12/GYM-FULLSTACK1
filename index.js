// index.js

const express = require('express');
const dotenv = require('dotenv');
const { connectDB } = require('./src/config/db');
const router = require('./src/router');
const fileUpload = require('express-fileupload');
const path = require('path');



dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

connectDB();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.json());
app.use(express.urlencoded({ extended: true })); 
app.use(fileUpload());
app.use('/uploads', express.static('uploads'));

app.get('/', (req, res) => {
  res.render('home');
});
app.get('/about', (req, res) => {
  res.render('about');
});

app.use('/api', router);

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: 'Internal Server Error' });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
