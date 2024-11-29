import mongoose from "mongoose";

const connectDatabase = async (connectionString: string) => {
  const conn = await mongoose.connect(connectionString);
  console.log(`MongoDB connected: ${conn.connection.host}`);
  return conn;
};

export const disconnectDatabase = () => {
  return mongoose.disconnect();
};

export default connectDatabase;
