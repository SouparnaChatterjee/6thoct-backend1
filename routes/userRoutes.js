const express = require('express');
const router = express.Router();
const User = require('../models/User');

// Create new user
router.post('/users', async (req, res) => {
  try {
    const { name, email, age } = req.body;
    const user = await User.create({ name, email, age });
    res.status(201).json({ message: 'User created successfully', user });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Add new address to a user
router.post('/users/:userId/address', async (req, res) => {
  try {
    const { userId } = req.params;
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: 'User not found' });

    user.addresses.push(req.body);
    await user.save();
    res.json({ message: 'Address added successfully', user });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Get summary of users and addresses
router.get('/users/summary', async (req, res) => {
  try {
    const users = await User.find();
    const totalUsers = users.length;
    const totalAddresses = users.reduce((sum, u) => sum + u.addresses.length, 0);
    const userList = users.map(u => ({ name: u.name, numberOfAddresses: u.addresses.length }));

    res.json({ totalUsers, totalAddresses, userList });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get full details of a user
router.get('/users/:userId', async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Delete a specific address
router.delete('/users/:userId/address/:addressId', async (req, res) => {
  try {
    const { userId, addressId } = req.params;
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: 'User not found' });

    user.addresses = user.addresses.filter(addr => addr._id.toString() !== addressId);
    await user.save();

    res.json({ message: 'Address deleted successfully', user });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;
