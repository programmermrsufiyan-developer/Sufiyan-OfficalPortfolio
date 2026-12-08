const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // 1. Check karein ke URI load hui ya nahi
    if (!process.env.MONGO_URI) {
      console.log("❌ ERROR: MONGO_URI .env file se load nahi ho rahi!");
      process.exit(1);
    }

    console.log("⏳ Connecting to MongoDB...");
    
    // 2. Database se connect karein
    const conn = await mongoose.connect(process.env.MONGO_URI);
    
    console.log(`✅ MongoDB Connected Successfully: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;