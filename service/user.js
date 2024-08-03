const User = require("../models/User");
const error = require("../utils/error");
const { parsePagination, calculateTotalPages } = require("../utils/pagination");

const ALLOWED_SORT_FIELDS = new Set([
  "name",
  "email",
  "accountStatus",
  "createdAt",
  "updatedAt",
]);

const findUsers = async (options = {}) => {
  const {
    search,
    role,
    accountStatus,
    sortBy = "createdAt",
    sortOrder = "desc",
    page = 1,
    limit = 20,
    select,
  } = options;

  const safeSortBy = ALLOWED_SORT_FIELDS.has(sortBy) ? sortBy : "createdAt";
  const filter = {};

  if (search) {
    filter.$or = [
      { name: { $regex: search, $options: "i" } },
      { email: { $regex: search, $options: "i" } },
    ];
  }

  if (role) {
    filter.roles = role;
  }

  if (accountStatus) {
    filter.accountStatus = accountStatus;
  }

  const { page: safePage, limit: safeLimit, skip } = parsePagination(page, limit);

  const query = User.find(filter)
    .sort({ [safeSortBy]: sortOrder === "asc" ? 1 : -1 })
    .skip(skip)
    .limit(safeLimit);

  if (select) {
    const safeFields = select
      .split(",")
      .map((f) => f.trim())
      .filter((f) => f && f !== "password" && f !== "+password")
      .join(" ");
    if (safeFields) {
      query.select(safeFields);
    }
  }

  const [items, total] = await Promise.all([
    query.exec(),
    User.countDocuments(filter),
  ]);

  return {
    items,
    total,
    page: safePage,
    limit: safeLimit,
    totalPages: calculateTotalPages(total, safeLimit),
  };
};

const findUserByProperty = (key, value) => {
  if (key === "_id") {
    return User.findById(value);
  }
  return User.findOne({ [key]: value });
};

const createNewUser = ({ name, email, password, roles, accountStatus }) => {
  const user = new User({
    name,
    email,
    password,
    roles: roles ? roles : ["STUDENT"],
    accountStatus: accountStatus ? accountStatus : "PENDING",
  });
  return user.save();
};

const updateUser = async (id, data) => {
  if (data.email) {
    const user = await findUserByProperty("email", data.email);

    if (user && String(user._id) !== id) {
      throw error("Email already in use", 400);
    }
  }

  return User.findByIdAndUpdate(id, { ...data }, { new: true });
};

const updateUserStatus = async (id, accountStatus) => {
  return User.findByIdAndUpdate(id, { accountStatus }, { new: true });
};

module.exports = {
  findUsers,
  findUserByProperty,
  createNewUser,
  updateUser,
  updateUserStatus,
};
