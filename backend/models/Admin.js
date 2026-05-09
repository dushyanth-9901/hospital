const mongoose = require("mongoose");

const adminSchema = new mongoose.Schema({

  // 👑 Admin Name
  name: {
    type: String,
    required: true
  },

  // 📧 Email
  email: {
    type: String,
    required: true
  },

  // 🔐 Password
  password: {
    type: String,
    required: true
  },

  // 🛡️ Role
  role: {
    type: String,
    default: "admin"
  }

});

module.exports = mongoose.model("Admin", adminSchema);