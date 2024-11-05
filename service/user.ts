import { FilterQuery } from "mongoose";
import User, { AccountStatus, IUser } from "../models/User";
import error from "../utils/error";
import { uniqueArray } from "../utils/array";
import { calculateTotalPages, parsePagination } from "../utils/pagination";
import { escapeRegex } from "../utils/sanitize";

export interface CreateUserInput {
  name: string;
  email: string;
  password: string;
  roles?: string[];
  accountStatus?: AccountStatus;
}

export interface UpdateUserInput {
  name?: string;
  email?: string;
  roles?: string[];
  accountStatus?: AccountStatus;
}

export interface FindUsersOptions {
  search?: string;
  role?: string;
  accountStatus?: AccountStatus;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
  page?: number;
  limit?: number;
  select?: string;
}

export interface PaginatedUsers {
  items: IUser[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

const ALLOWED_SORT_FIELDS = new Set([
  "name",
  "email",
  "accountStatus",
  "createdAt",
  "updatedAt",
]);

export const findUsers = async (
  options: FindUsersOptions = {}
): Promise<PaginatedUsers> => {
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
  const filter: FilterQuery<IUser> = {};

  if (search) {
    const safeSearch = escapeRegex(search);
    filter.$or = [
      { name: { $regex: safeSearch, $options: "i" } },
      { email: { $regex: safeSearch, $options: "i" } },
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

export const findUserByProperty = (key: string, value: string) => {
  if (key === "_id") {
    return User.findById(value);
  }
  return User.findOne({ [key]: value });
};

export const createNewUser = ({
  name,
  email,
  password,
  roles,
  accountStatus,
}: CreateUserInput): Promise<IUser> => {
  const user = new User({
    name,
    email,
    password,
    roles: roles ? uniqueArray(roles) : ["STUDENT"],
    accountStatus: accountStatus ? accountStatus : "PENDING",
  });
  return user.save();
};

export const updateUser = async (id: string, data: UpdateUserInput) => {
  if (data.email) {
    const user = await findUserByProperty("email", data.email);

    if (user && String(user._id) !== id) {
      throw error("Email already in use", 400);
    }
  }

  return User.findByIdAndUpdate(id, { ...data }, { new: true });
};

export const updateUserStatus = async (
  id: string,
  accountStatus: AccountStatus
) => {
  return User.findByIdAndUpdate(id, { accountStatus }, { new: true });
};
