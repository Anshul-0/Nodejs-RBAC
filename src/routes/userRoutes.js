const express = require("express");
const verifyToken = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");
const router = express.Router();

//only admin can access this router

router.get("/admin", verifyToken, authorizeRoles("admin"), (req, res) => {
  res.json({ message: "WELCOME ADMIN" });
});

//Both admin and manager can access this router

router.get(
  "/manager",
  verifyToken,
  authorizeRoles("admin", "manager"),
  (req, res) => {
    res.json({ message: "WELCOME MANAGER" });
  }
);

//All can access this router

router.get(
  "/user",
  verifyToken,
  authorizeRoles,
  authorizeRoles("admin", "manager", "user"),
  (req, res) => {
    res.json({ message: "WELCOME USER" });
  }
);

module.exports = router;
