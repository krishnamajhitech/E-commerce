const mongoose = require('mongoose');
const User = require('../models/User');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

const resetPassword = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected');

        const email = 'admin@gmail.com';
        const newPassword = 'admin123';

        let user = await User.findOne({ email });

        if (!user) {
            console.log('Admin user not found, creating one...');
            user = new User({
                username: 'Admin',
                email: email,
                password: newPassword,
                isAdmin: true
            });
        } else {
            user.password = newPassword;
            user.isAdmin = true; // Ensure they are admin
        }

        await user.save();
        console.log(`Success! Password for ${email} set to: ${newPassword}`);
        process.exit();
    } catch (error) {
        console.error('Error:', error);
        process.exit(1);
    }
};

resetPassword();
