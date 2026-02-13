import mongoose from "mongoose";

const userSessionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      require: true,
      index: true,
    },
    token: {
      type: String,
      require: true,
    },
    ip_address: String,
    user_agent: String,
    expire_at: {
      type: Date,
      required: true,
    },
  },
  { timestamps: true },
);

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    username: {
      type: String,
      unique: true,
      required: true,
      trim: true,
      lowercase: true,
    },
    email: {
      type: String,
      unique: true,
      sparse: true,
      lowercase: true,
    },
    phone_number: {
      type: String,
      unique: true,
      default: null,
      sparse: true,
    },
    is_email_verified: { type: Boolean, default: false },
    is_phone_number_verified: { type: Boolean, default: false },
    hashed_password: {
      type: String,
      required: true,
      select: false,
    },
    verification_code: {
      type: String,
      default: null,
      select: false,
    },
    verification_code_expire: {
      type: Date,
      default: null,
      select: false,
    },
    is_active: { type: Boolean, default: true },
    is_blocked: { type: Boolean, default: false },
    remarks: { type: String, default: null },
    sessions: [userSessionSchema],
  },
  { timestamps: true },
);

export const User = mongoose.model("User", userSchema);
