require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

// Connect MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/transactionDB")
.then(() => console.log("MongoDB Connected - server.js:10"))
.catch(err => console.log(err));

// Test route
app.get("/", (req, res) => {
  res.send("Server is running BY AKSHARA");
});

// Start server
app.listen(5000, () => {
  console.log("Server running on port 5000 - server.js:20");
});