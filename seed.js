const mongoose = require("mongoose");
const User = require("./models/User");
const Tenant = require("./models/Tenant");
const bcrypt = require("bcrypt");
require("dotenv").config();

async function seed() {
  try {
    await Tenant.deleteMany({});
    await User.deleteMany({});

    const acmeTenant = await Tenant.create({ name: "Acme", slug: "acme", plan: "Free" });
    const globexTenant = await Tenant.create({ name: "Globex", slug: "globex", plan: "Free" });

    const salt = await bcrypt.genSalt(10);
    const users = [
      { email: "admin@acme.test", password: await bcrypt.hash("password", salt), role: "Admin", tenant: acmeTenant._id },
      { email: "user@acme.test", password: await bcrypt.hash("password", salt), role: "Member", tenant: acmeTenant._id },
      { email: "admin@globex.test", password: await bcrypt.hash("password", salt), role: "Admin", tenant: globexTenant._id },
      { email: "user@globex.test", password: await bcrypt.hash("password", salt), role: "Member", tenant: globexTenant._id },
    ];

    await User.insertMany(users);
    console.log("Seeding complete");
    process.exit();
  } catch (err) {
    console.log("Seeding error:", err);
    process.exit(1);
  }
}


mongoose
  .connect(process.env.MONGO_URI)  // use the same variable as in .env
  .then(() => {
    console.log("MongoDB connected for seeding");
    seed();
  })
  .catch((err) => console.log("MongoDB connection error:", err));

