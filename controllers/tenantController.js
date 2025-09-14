// const Tenant = require("../models/Tenant");

// const upgradeTenant = async (req, res) => {
//   const tenant = req.user.tenant;
//   if (req.user.role !== "Admin") return res.status(403).json({ message: "Forbidden" });

//   tenant.plan = "pro";
//   await tenant.save();
//   res.json({ message: "Upgrade successful!" });
// };

// module.exports = { upgradeTenant };
const Tenant = require("../models/Tenant");

const upgradeTenant = async (req, res) => {
  try {
    if (req.user.role !== "Admin") 
      return res.status(403).json({ message: "Forbidden" });

    // Fetch tenant document
    const tenant = await Tenant.findById(req.user.tenant);
    if (!tenant) return res.status(404).json({ message: "Tenant not found" });

    // Update plan
    tenant.plan = "Pro"; // match enum exactly
    await tenant.save();

    res.json({ message: "Upgrade successful!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Upgrade failed." });
  }
};

module.exports = { upgradeTenant };
