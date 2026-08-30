const express = require("express");
const cors = require("cors");
require("dotenv").config();
const connectDB = require("./config/database");
const customerRoutes = require("./routes/customerRoutes");

const vehicleRoutes = require("./routes/vehicleRoutes");
const serviceRoutes = require("./routes/serviceRoutes"); // 1. Imported service routes

const app = express();

// Connect to MongoDB
connectDB();

// Security middleware to let the Frontend talk to the Backend
app.use(cors());
app.use(express.json());

// Link our custom API endpoints
app.use("/api/customers", customerRoutes);
app.use("/api/vehicles", vehicleRoutes);
app.use("/api/services", serviceRoutes); // 2. Activated service tracking route layer

// Simple health check route
app.get("/", (req, res) => {
  res.json({ message: "Vehicle Service Management API is running" });
});

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

