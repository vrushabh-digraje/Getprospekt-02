// Usage (from backend/): node src/set_admin_password.js
// Reads MONGO_URI from .env and asks for the new password.
import dotenv from "dotenv";
import mongoose from "mongoose";
import readline from "readline/promises";
import connectDB from "./config/db.js";
import User from "./models/User.js";

dotenv.config();

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const email = (await rl.question("Admin email: ")).toLowerCase().trim();
const password = await rl.question("New password (12+ characters): ");
rl.close();

if (password.length < 12) {
  console.error("Password too short. Nothing changed.");
  process.exit(1);
}

await connectDB();
const user = await User.findOne({ email });
if (!user) {
  console.error("No user with that email. Nothing changed.");
} else {
  user.password = password; // hashed by the model before saving
  await user.save();
  console.log("Password updated.");
}
await mongoose.disconnect();
