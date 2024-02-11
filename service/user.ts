import User, { AccountStatus, IUser } from "../models/User";
import error from "../utils/error";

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

export const findUsers = () => {
  return User.find();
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
    roles: roles ? roles : ["STUDENT"],
    accountStatus: accountStatus ? accountStatus : "PENDING",
  });
  return user.save();
};

export const updateUser = async (id: string, data: UpdateUserInput) => {
  if (data.email) {
    const user = await findUserByProperty("email", data.email);

    if (user) {
      throw error("Email already in use", 400);
    }
  }

  return User.findByIdAndUpdate(id, { ...data }, { new: true });
};
