const mongoose = require("mongoose");

const connectDatabase = (connectionString) => {
  return mongoose.connect(connectionString);
};

const disconnectDatabase = () => {
  return mongoose.disconnect();
};

module.exports = connectDatabase;
module.exports.disconnectDatabase = disconnectDatabase;
