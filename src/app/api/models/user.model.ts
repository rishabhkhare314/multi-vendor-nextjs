import mongoose, { mongo } from "mongoose";

type UserType = {
  // Define user properties here
  id?: mongoose.Types.ObjectId;
  name: string;
  email: string;
  password?: string;
  image?: string;
  role?: "user" | "admin" | "vendor";

  //for vendor
  shopName?: string;
  shopDescription?: string;
  gstNumber?: string;
  address?: string;
  phoneNumber?: string;
  isApproved?: boolean;
  verficiationStatus?: "pending" | "verified" | "rejected";
  requestedAt?: Date;
  approvedAt?: Date;
  rejectedAt?: Date;
  rejectionReason?: string;

  vendorProducts?: mongoose.Types.ObjectId[];
  orders?: mongoose.Types.ObjectId[];
  cart?: {
    product: mongoose.Types.ObjectId;
    quantity: number;
  }[];

  //   wishlist?: mongoose.Types.ObjectId[];
  //   reviews?: mongoose.Types.ObjectId[];

  updatedAt?: Date;
  createdAt?: Date;
};
const userSchema = new mongoose.Schema<UserType>(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
    },
    image: {
      type: String,
    },
    role: {
      type: String,
      enum: ["user", "admin", "vendor"],
      default: "user",
    },
    // Vendor-specific fields
    shopName: { type: String },
    shopDescription: { type: String },
    gstNumber: { type: String },
    address: { type: String },
    phoneNumber: { type: String },
    isApproved: { type: Boolean, default: false },
    verficiationStatus: {
      enum: ["pending", "verified", "rejected"],
      type: String,
      default: "pending",
    },
    requestedAt: {
      type: Date,
      default: Date.now,
    },
    approvedAt: {
      type: Date,
    },
    rejectedAt: {
      type: Date,
    },
    rejectionReason: {
      type: String,
    },
    vendorProducts: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
      },
    ],
    orders: [
      {
        type: mongoose.Schema.Types.ObjectId,
      },
    ],
    cart: [
      {
        product: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
        quantity: { type: Number, default: 1 },
      },
    ],
  },
  { timestamps: true },
);
const User = mongoose.models?.User ??  mongoose.model<UserType>("User", userSchema);

export default User;
