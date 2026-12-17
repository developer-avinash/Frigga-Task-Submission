const express = require("express");
const cors = require("cors");
const transactionRoutes = require("./routes/transactionRoutes");
const errorHandler = require("./middleware/errorHandler");
const { CATEGORIES } = require("./models/Transaction");

const app = express();

const clientUrl = process.env.CLIENT_URL || "http://localhost:5173";
app.use(
  cors({
    origin: clientUrl,
  })
);
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.status(200).json({ success: true, message: "API is running" });
});

app.get("/api/categories", (req, res) => {
  res.status(200).json({ success: true, data: CATEGORIES });
});

app.use("/api/transactions", transactionRoutes);

// 404 handler for unknown API routes
app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found" });
});

// Centralized error handler
app.use(errorHandler);

module.exports = app;
