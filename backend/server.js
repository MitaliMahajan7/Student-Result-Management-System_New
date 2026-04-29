const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();
const studentRoutes = require("./routes/studentRoutes");
const authRoutes = require("./routes/authRoutes");
const subjectRoutes = require("./routes/subjectRoutes");
const resultRoutes = require("./routes/resultRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use("/students", studentRoutes);
app.use("/auth", authRoutes);
app.use("/subjects", subjectRoutes);
app.use("/results", resultRoutes);

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/srms")
.then(() => console.log(" MongoDB Connected"))
.catch(err => console.log("❌ DB Error:", err));

// Test Route
app.get("/", (req, res) => {
  res.send("SRMS Backend Running ");
});
app.use(cors({
  origin: "http://localhost:3000"
}));

// Start Server
app.listen(5000, () => {
  console.log(" Server running on port 5000");
});