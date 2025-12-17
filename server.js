const express = require("express");
const logger = require("./middleware/logger");
const studentRoutes = require("./routes/studentRoutes");
const authRoutes = require("./routes/authRoutes");
const mongoose = require("mongoose");
const app = express();

// built-in middleware
app.use(express.json());

// custom middleware
app.use(logger);

// routes
app.use("/api/students", studentRoutes);
app.use("/api/auth", authRoutes);



mongoose.connect('mongodb://localhost:27017/studentdb')
.then(()=>{
  console.log("Connected to MongoDB");
})
.catch((err)=>{
  console.error("Failed to connect to MongoDB", err);
});

// start server
app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
