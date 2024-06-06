const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const env = require("../config/env");
const { findUserByProperty, createNewUser } = require("./user");
const error = require("../utils/error");

const registerService = async ({
  name,
  email,
  password,
  roles,
  accountStatus,
}) => {
  const user = await findUserByProperty("email", email);

  if (user) throw error("User already exists!", 400);

  const salt = await bcrypt.genSalt(10);
  const hash = await bcrypt.hash(password, salt);
  return createNewUser({ name, email, password: hash, roles, accountStatus });
};

const loginService = async ({ email, password }) => {
  const user = await findUserByProperty("email", email);

  if (!user) throw error("Invalid credential!", 400);

  if (user.accountStatus === "REJECTED") {
    throw error("Account has been rejected", 403);
  }

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) throw error("Invalid credential!", 400);

  const payload = {
    _id: user._id,
    name: user.name,
    email: user.email,
    roles: user.roles,
    accountStatus: user.accountStatus,
  };

  const token = jwt.sign(payload, env.jwtSecret, {
    expiresIn: env.jwtExpiresIn,
  });

  const refreshToken = jwt.sign({ _id: user._id }, env.jwtRefreshSecret, {
    expiresIn: env.jwtRefreshExpiresIn,
  });

  return { token, refreshToken };
};

const refreshTokenService = async (refreshToken) => {
  const decoded = jwt.verify(refreshToken, env.jwtRefreshSecret);

  const user = await findUserByProperty("_id", decoded._id);
  if (!user) {
    throw error("User not found", 401);
  }

  if (user.accountStatus === "REJECTED") {
    throw error("Account has been rejected", 403);
  }

  const payload = {
    _id: user._id,
    name: user.name,
    email: user.email,
    roles: user.roles,
    accountStatus: user.accountStatus,
  };

  const token = jwt.sign(payload, env.jwtSecret, {
    expiresIn: env.jwtExpiresIn,
  });

  const nextRefreshToken = jwt.sign({ _id: user._id }, env.jwtRefreshSecret, {
    expiresIn: env.jwtRefreshExpiresIn,
  });

  return { token, refreshToken: nextRefreshToken };
};

const changePasswordService = async (userId, currentPassword, newPassword) => {
  const user = await findUserByProperty("_id", userId);
  if (!user) {
    throw error("User not found", 404);
  }

  const isMatch = await bcrypt.compare(currentPassword, user.password);
  if (!isMatch) {
    throw error("Current password is incorrect", 400);
  }

  const salt = await bcrypt.genSalt(10);
  user.password = await bcrypt.hash(newPassword, salt);
  await user.save();
};

module.exports = {
  registerService,
  loginService,
  refreshTokenService,
  changePasswordService,
};
