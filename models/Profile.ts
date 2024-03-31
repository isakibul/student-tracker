import { Document, model, Schema, Types } from "mongoose";

export interface IProfile extends Document {
  firstName?: string;
  lastName?: string;
  phone?: string;
  avatar?: string;
  user: Types.ObjectId;
}

const profileSchema = new Schema<IProfile>(
  {
    firstName: {
      type: String,
      trim: true,
    },
    lastName: {
      type: String,
      trim: true,
    },
    phone: {
      type: String,
      trim: true,
    },
    avatar: {
      type: String,
      trim: true,
    },
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
  },
  { timestamps: true }
);

const Profile = model<IProfile>("Profile", profileSchema);

export default Profile;
