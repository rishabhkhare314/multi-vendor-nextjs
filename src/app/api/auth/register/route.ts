import { connectDB } from "./../../lib/connectDB";
import User from "./../../models/user.model";
import { NextRequest } from "next/server";
import bcrypt from "bcryptjs";
export async function GET() {
  console.log("Received GET request at /api/auth/register");
  console.log("Received GET request at /api/auth/register");
  return new Response("Hello, World!");
}

export async function POST(Request: NextRequest) {
  await connectDB();
  try {
    const { email, password, name } = await Request.json();
    console.log("Received email:", email);
    console.log("Received password:", password);

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return new Response("User already exists", { status: 400 });
    }
    const salt = await bcrypt.genSalt(10);
    console.log("Generated salt:", salt);

    const hashedPassword = await bcrypt.hash(password, salt);
    console.log("Hashed password:", hashedPassword);

    const newUser = new User({
      email,
      password: hashedPassword,
      name,
    });

    await newUser.save();

    const data = await User.findOne({ email });
    return new Response(data, {
      status: 201,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Error in POST /api/auth/register:", error);
    return new Response("Internal server error", { status: 500 });
  }
}
