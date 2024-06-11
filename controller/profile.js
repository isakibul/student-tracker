const { findProfileByUserId, upsertProfile } = require("../service/profile");
const error = require("../utils/error");

const getMyProfile = async (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({ message: "Unauthorized!" });
  }

  try {
    const profile = await findProfileByUserId(String(req.user._id));
    if (!profile) {
      return res.status(200).json({ profile: null, user: req.user });
    }
    return res.status(200).json(profile);
  } catch (e) {
    next(e);
  }
};

const updateMyProfile = async (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({ message: "Unauthorized!" });
  }

  try {
    const profile = await upsertProfile(String(req.user._id), req.body);
    return res.status(200).json(profile);
  } catch (e) {
    next(e);
  }
};

const getProfileByUserId = async (req, res, next) => {
  const { userId } = req.params;

  try {
    const profile = await findProfileByUserId(userId);
    if (!profile) {
      throw error("Profile not found", 404);
    }
    return res.status(200).json(profile);
  } catch (e) {
    next(e);
  }
};

module.exports = {
  getMyProfile,
  updateMyProfile,
  getProfileByUserId,
};
