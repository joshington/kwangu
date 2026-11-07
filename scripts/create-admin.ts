

import "dotenv/config";

import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import Admin from "../src/models/Admin";

async function createAdmin() {
  const mongoUri = process.env.MONGODB_URI;
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;

  if (!mongoUri || !email || !password) {
    throw new Error(
      "MONGODB_URI, ADMIN_EMAIL and ADMIN_PASSWORD must be set in .env.local"
    );
  }

  if (password.length < 12) {
    throw new Error("Admin password must be at least 12 characters.");
  }

  await mongoose.connect(mongoUri);

  const existingAdmin = await Admin.findOne({ email });

  if (existingAdmin) {
    throw new Error(
      "An admin account with this email already exists. No account was changed."
    );
  }

  const passwordHash = await bcrypt.hash(password, 12);

  await Admin.create({
    email,
    passwordHash,
    role: "admin",
    isActive: true,
  });

  console.log(`Admin account created successfully for ${email}`);
}

createAdmin()
  .catch((error) => {
    console.error("Admin creation failed:", error.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
    }
  });
