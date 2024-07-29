const mongoose = require("mongoose");

const connectDatabase = async (connectionString) => {
  const conn = await mongoose.connect(connectionString);
  console.log(`MongoDB connected: ${conn.connection.host}`);
  return conn;
};

const disconnectDatabase = () => {
  return mongoose.disconnect();
};

module.exports = connectDatabase;
module.exports.disconnectDatabase = disconnectDatabase;
