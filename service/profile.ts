import Profile, { IProfile } from "../models/Profile";

export interface UpsertProfileInput {
  firstName?: string;
  lastName?: string;
  phone?: string;
  avatar?: string;
  bio?: string;
  department?: string;
}

export const findProfileByUserId = (userId: string) => {
  return Profile.findOne({ user: userId }).populate("user", "-password");
};

export const upsertProfile = (
  userId: string,
  data: UpsertProfileInput
): Promise<IProfile> => {
  return Profile.findOneAndUpdate(
    { user: userId },
    { $set: { ...data, user: userId } },
    { new: true, upsert: true, runValidators: true }
  ).populate("user", "-password");
};

