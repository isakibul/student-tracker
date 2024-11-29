import { Document, model, Schema } from "mongoose";

export type AccountStatus = "PENDING" | "ACTIVE" | "REJECTED";

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  roles: string[];
  accountStatus: AccountStatus;
  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: true,
      minlength: 3,
      maxlength: 30,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      validate: {
        validator: function (v: string): boolean {
          return /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(v);
        },
        message: (prop: { value: string }) => `Invalid Email: ${prop.value}`,
      },
    },
    password: {
      type: String,
      minlength: [6, "Password is too short!"],
      required: true,
    },
    roles: {
      type: [String],
      required: true,
      default: ["STUDENT"],
    },
    accountStatus: {
      type: String,
      enum: ["PENDING", "ACTIVE", "REJECTED"],
      default: "PENDING",
      required: true,
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform(_doc, ret) {
        delete (ret as { password?: string }).password;
        return ret;
      },
    },
  }
);

userSchema.index({ accountStatus: 1 });

const User = model<IUser>("User", userSchema);

export default User;
