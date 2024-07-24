const jwt = require("jsonwebtoken");
const env = require("../config/env");
const User = require("../models/User");

const authenticate = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({ message: "Authorization header is missing" });
    }

    if (!/^Bearer\s+/i.test(authHeader)) {
      return res.status(401).json({ message: "Malformed authorization header" });
    }
    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, env.jwtSecret);

    const user = await User.findById(decoded._id);

    if (!user) {
      return res.status(401).json({ message: "Unauthorized!" });
    }

    if (user.accountStatus === "REJECTED") {
      return res.status(403).json({ message: "Account has been rejected" });
    }

    req.user = user;
    next();
  } catch (e) {
    res.status(400).json({ message: "Invalid token!" });
  }
};

module.exports = authenticate;
