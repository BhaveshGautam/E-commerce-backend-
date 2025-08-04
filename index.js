const express = require("express");
require('dotenv').config()
const app = express();
const PORT = 4000;
const cors = require("cors")

app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:3000',
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
const connectDb = require("./db");

app.get("/", (req, res) => {
  res.status(200).json({message:"you have the Access"})
});

// routers
const authRoutes = require("./routes/auth.routes");
const userRoutes = require("./routes/user.route");
const productRoutes = require("./routes/product.route");
const { isloggedIn } = require("./middlware");

app.use("/auth",authRoutes);
app.use("/user",isloggedIn,userRoutes);
app.use("/product/all",productRoutes);

app.listen(PORT, () => {
  connectDb()
  console.log("Server running on port " + PORT)
});

