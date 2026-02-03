const mongoose = require('mongoose');
require('dotenv').config();

const testConnection = async () => {
    console.log("Attempting to connect to MongoDB...");
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`MongoDB Connected: ${conn.connection.host}`);
        process.exit(0);
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

testConnection();
