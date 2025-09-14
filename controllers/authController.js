const User = require("../models/User");
const Tenant = require("../models/Tenant");
const jwt = require("jsonwebtoken");

const login = async (req, res) => {
  const { email, password } = req.body;
  console.log("in login request")
  try {
    const user = await User.findOne({ email }).populate("tenant");
    console.log("Login attempt:", email);
console.log("Plain password from user:", password);
console.log("Stored hashed password in DB:", user.password);

    console.log("In auth controller")
    if (!user) return res.status(401).json({ message: "Invalid credentials" });
    
   const bcrypt = require("bcrypt");
    const isMatch = await bcrypt.compare(password, user.password);

    // const isMatch = await user.comparePassword(password);
    if (!isMatch) return res.status(401).json({ message: "Invalid credentials" });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });
    res.json({ token, role: user.role });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { login };
