require("./config/db");

const express = require("express");
const cors = require("cors");

const app = express();


// 🔥 ROUTES
const authRoutes = require("./routes/authRoutes");


// 🔥 MIDDLEWARE
app.use(cors());
app.use(express.json());


// 🔥 API ROUTES
app.use("/api/auth", authRoutes);



// 🚀 SERVER
app.listen(5000, () => {

  console.log(
    "Server running on http://localhost:5000"
  );

});