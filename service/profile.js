const Profile = require("../models/Profile");

const findProfileByUserId = (userId) => {
  return Profile.findOne({ user: userId }).populate("user", "-password");
};

const upsertProfile = (userId, data) => {
  return Profile.findOneAndUpdate(
    { user: userId },
    { $set: { ...data, user: userId } },
    { new: true, upsert: true, runValidators: true }
  ).populate("user", "-password");
};

module.exports = {
  findProfileByUserId,
  upsertProfile,
};
