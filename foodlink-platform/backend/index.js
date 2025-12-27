const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// MongoDB Connection
const uri = process.env.MONGO_URI;
mongoose.connect(uri);
const connection = mongoose.connection;
connection.once('open', () => {
  console.log("MongoDB database connection established successfully");
})

// API Routes
const authRouter = require('./routes/auth');
const foodRouter = require('./routes/food');
const postsRouter = require('./routes/posts');

app.use('/api/auth', authRouter);
app.use('/api/food', foodRouter);
app.use('/api/posts', postsRouter);

app.listen(port, () => {
  console.log(`Server is running on port: ${port}`);
});
