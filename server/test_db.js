import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const testConnect = async () => {
  try {
    console.log(`Trying to connect to: ${process.env.MONGO_URI ? 'URI FOUND' : 'URI NOT FOUND'}`);
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

testConnect();
