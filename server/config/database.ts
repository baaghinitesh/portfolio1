import mongoose from 'mongoose';

const connectDB = async (): Promise<void> => {
  try {
    const mongoURI = `mongodb://${process.env.MONGO_USER}:${process.env.MONGO_PASSWORD}@${process.env.MONGO_INNER_HOST}:${process.env.MONGO_INNER_PORT}/${process.env.MONGO_DB}?authSource=admin`;
    
    const conn = await mongoose.connect(mongoURI, {
      // These options are included by default in newer versions of mongoose
      // but we include them for clarity
    });

    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error('Error connecting to MongoDB:', error);
    process.exit(1);
  }
};

export default connectDB;