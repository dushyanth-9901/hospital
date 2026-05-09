const Admin = require("../models/Admin");


// 👑 REGISTER ADMIN
const registerAdmin = async (req, res) => {

  try {

    const newAdmin = new Admin(req.body);

    await newAdmin.save();

    res.json({
      success: true,
      message: "Admin Registered"
    });

  } catch (error) {

    res.json({
      success: false,
      message: error.message
    });

  }

};


// 🔐 LOGIN ADMIN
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
        message: "Invalid Credentials"
      });

    }

    res.json({
      success: true,
      admin
    });

  } catch (error) {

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