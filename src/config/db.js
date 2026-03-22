import mongoose from 'mongoose';

export const connectDB = async () => {
  const { DB_USER, DB_PASS, DB_HOST, DB_PORT, MONGO_DB } = process.env;

  const uri = `mongodb://${DB_USER}:${DB_PASS}@${DB_HOST}:${DB_PORT}/${MONGO_DB}?authSource=admin`;
  console.log(uri);
  try {
    await mongoose.connect(uri);
    console.log('Successfully connected to MongoDB');
  } catch (error) {
    console.error('MongoDB connection error:', error.message);
    process.exit(1);
  }
};
