const mongoose = require('mongoose');
const User = require('../models/User');
const dotenv = require('dotenv');
const path = require('path');

// Load env vars
dotenv.config({ path: path.join(__dirname, '../.env') });

const fixAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected');

    const adminEmail = 'admin@gmail.com';
    const adminPassword = 'password';

    let user = await User.findOne({ email: adminEmail });

    if (user) {
      console.log('Admin user found. Updating...');
      user.password = adminPassword;
      user.isAdmin = true;
      await user.save();
      console.log('Admin user updated successfully.');
    } else {
      console.log('Admin user not found. Creating...');
      user = new User({
        username: 'Admin',
        email: adminEmail,
        password: adminPassword,
        isAdmin: true
      });
      await user.save();
      console.log('Admin user created successfully.');
    }

    mongoose.disconnect();
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
};

fixAdmin();
