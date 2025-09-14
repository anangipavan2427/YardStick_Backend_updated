const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const { upgradeTenant } = require("../controllers/tenantController");

router.use(authMiddleware);

router.post("/upgrade", upgradeTenant);

module.exports = router;
