const User = require("../models/User");
const Admin = require("../models/Admin");



// =====================================================
// 👤 USER REGISTER
// =====================================================

exports.registerUser = async (req, res) => {

  try {

    const { name, email, password } = req.body;

    // 🔍 CHECK USER
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.json({
        success: false,
        message: "User already exists"
      });
    }

    // ✅ CREATE USER
    const newUser = new User({
      name,
      email,
      password
    });

    await newUser.save();

    res.json({
      success: true,
      message: "Registration Success"
    });

  } catch (error) {

    res.json({
      success: false,
      message: error.message
    });

  }

};



// =====================================================
// 👤 USER LOGIN
// =====================================================

exports.loginUser = async (req, res) => {

  try {

    const { email, password } = req.body;

    const user = await User.findOne({
      email,
      password
    });

    if (!user) {

      return res.json({
        success: false,
        message: "Invalid Credentials"
      });

    }

    res.json({
      success: true,
      user
    });

  } catch (error) {

    res.json({
      success: false,
      message: error.message
    });

  }

};




// =====================================================
// 👑 ADMIN LOGIN
// =====================================================

exports.loginAdmin = async (req, res) => {

  try {

    const { email, password } = req.body;

    const admin = await Admin.findOne({
      email,
      password
    });

    if (!admin) {

      return res.json({
        success: false,
        message: "Invalid Admin Credentials"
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