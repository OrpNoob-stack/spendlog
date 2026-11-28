const mongoose = require('mongoose');
async function connectDB() {
  if (!process.env.MONGODB_URI) throw new Error('MONGODB_URI is not configured.');
  await mongoose.connect(process.env.MONGODB_URI, {serverSelectionTimeoutMS:12000, maxPoolSize:8});
  console.log('MongoDB connection established.');
}
module.exports = { connectDB };
