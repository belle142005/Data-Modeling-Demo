require('dotenv').config({ path: 'C:\\xampp\\htdocs\\data-modeling-demo\\.env' });

const express = require('express');

const mongoose = require('mongoose');

const app = express();

app.use(express.json());

// Connect to MongoDB

mongoose.connect(process.env.MONGO_URI).then(() => {

  console.log('Connected to MongoDB');

}).catch(err => {

  console.error('MongoDB connection error:', err);

});

// Define User Schema

const userSchema = new mongoose.Schema({

  name: String,

  email: {

    type: String,

    required: true

  },

  createdAt: {

    type: Date,

    default: Date.now

  }

});

const User = mongoose.model('User', userSchema);

// Define Task Schema

const taskSchema = new mongoose.Schema({

  title: String,

  description: String,

  completed: {

    type: Boolean,

    default: false

  },

  userId: {

    type: mongoose.Schema.Types.ObjectId,

    ref: 'User'

  }

});

const Task = mongoose.model('Task', taskSchema);

// Routes

// Create User

app.post('/users', async (req, res) => {

  try {

    const user = new User(req.body);

    await user.save();

    res.status(201).json(user);

  } catch (err) {

    res.status(400).json({ error: err.message });

  }

});

// Create Task

app.post('/tasks', async (req, res) => {

  try {

    const task = new Task(req.body);

    await task.save();

    res.status(201).json(task);

  } catch (err) {

    res.status(400).json({ error: err.message });

  }

});

// Get all Users

app.get('/users', async (req, res) => {

  try {

    const users = await User.find();

    res.json(users);

  } catch (err) {

    res.status(500).json({ error: err.message });

  }

});

// Get all Tasks with populated user

app.get('/tasks', async (req, res) => {

  try {

    const tasks = await Task.find().populate('userId');

    res.json(tasks);

  } catch (err) {

    res.status(500).json({ error: err.message });

  }

});

app.listen(3001, () => {

  console.log('Server running on port 3001');

});