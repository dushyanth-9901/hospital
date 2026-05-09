const Admin = require("../models/Admin");


// =====================================================
// 👑 REGISTER ADMIN
// =====================================================

const registerAdmin = async (req, res) => {

  try {

    const { email, password } = req.body;

    const adminExists = await Admin.findOne({ email });

    if (adminExists) {

      return res.json({
        success: false,
        message: "Admin already exists"
      });

    }

    const admin = await Admin.create({
      email,
      password
    });

    res.json({
      success: true,
      admin
    });

  }

  catch (error) {

    res.json({
      success: false,
      message: error.message
    });

  }

};



// =====================================================
// 🔐 LOGIN ADMIN
// =====================================================

const loginAdmin = async (req, res) => {

  try {

    const { email, password } = req.body;

    const admin = await Admin.findOne({
      email,
      password
    });

    if (!admin) {

      return res.json({
        success: false,
        message: "Invalid credentials"
      });

    }

    res.json({
      success: true,
      admin
    });

  }

  catch (error) {

    res.json({
      success: false,
      message: error.message
    });

  }

};


module.exports = {
  registerAdmin,
  loginAdmin
};