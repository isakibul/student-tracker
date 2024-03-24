import mongoose from "mongoose";

const connectDatabase = (connectionString: string) => {
  return mongoose.connect(connectionString);
};

export default connectDatabase;

export const disconnectDatabase = () => {
  return mongoose.disconnect();
};
