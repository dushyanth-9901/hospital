const express = require("express");

const router = express.Router();

const {
  registerAdmin,
  loginAdmin
} = require("../controllers/adminController");


// 👑 REGISTER ADMIN
router.post("/register", registerAdmin);


// 🔐 LOGIN ADMIN
router.post("/login", loginAdmin);


module.exports = router;