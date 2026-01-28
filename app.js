const express = require("express");
const app = express();

// Normal route
app.get("/", (req, res) => {
  res.send("Server is running");
});

// Error route
app.get("/error", (req, res) => {
  throw new Error("Something went wrong!");
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// Error-handling middleware
app.use((err, req, res, next) => {
  res.status(500).json({
    error: err.message
  });
});

app.listen(4000, () => {
  console.log("Server running on port 4000");
});
