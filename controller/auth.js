const {
  registerService,
  loginService,
  refreshTokenService,
  changePasswordService,
} = require("../service/auth");

const registerController = async (req, res, next) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: "Invalid credentials!" });
  }

  try {
    const user = await registerService({ name, email, password });
    return res.status(201).json({ message: "User created successfully", user });
  } catch (e) {
    next(e);
  }
};

const loginController = async (req, res, next) => {
  const { email, password } = req.body;

  try {
    const { token, refreshToken } = await loginService({ email, password });
    return res
      .status(200)
      .json({ message: "Login successful!", token, refreshToken });
  } catch (e) {
    next(e);
  }
};

const getCurrentUserController = (req, res) => {
  return res.status(200).json({ user: req.user });
};

const refreshTokenController = async (req, res, next) => {
  const { refreshToken } = req.body;

  try {
    const tokens = await refreshTokenService(refreshToken);
    return res.status(200).json({ message: "Token refreshed", ...tokens });
  } catch (e) {
    next(e);
  }
};

const changePasswordController = async (req, res, next) => {
  const { currentPassword, newPassword } = req.body;

  if (!req.user) {
    return res.status(401).json({ message: "Unauthorized!" });
  }

  try {
    await changePasswordService(
      String(req.user._id),
      currentPassword,
      newPassword
    );
    return res.status(200).json({ message: "Password updated successfully" });
  } catch (e) {
    next(e);
  }
};

module.exports = {
  registerController,
  loginController,
  getCurrentUserController,
  refreshTokenController,
  changePasswordController,
};
