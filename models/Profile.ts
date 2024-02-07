import { Document, model, Schema, Types } from "mongoose";

export interface IProfile extends Document {
  firstName?: string;
  lastName?: string;
  phone?: string;
  avatar?: string;
  user?: Types.ObjectId;
}

const profileSchema = new Schema<IProfile>({
  firstName: String,
  lastName: String,
  phone: String,
  avatar: String,
  user: {
    type: Schema.Types.ObjectId,
    ref: "User",
  },
});

const Profile = model<IProfile>("Profile", profileSchema);

export default Profile;
