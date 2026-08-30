const express = require("express");
const cors = require("cors");
require("dotenv").config();
const connectDB = require("./config/database");
const customerRoutes = require("./routes/customerroutes");
const vehicleRoutes = require("./routes/vehicleRoutes"); // 1. Added vehicle routes import

const app = express();

// Connect to MongoDB
connectDB();

// Security middleware to let the Frontend talk to the Backend
app.use(cors({ origin: "http://localhost:5175" }));
app.use(express.json());

// Link our custom API endpoints
app.use("/api/customers", customerRoutes);
app.use("/api/vehicles", vehicleRoutes); // 2. Activated vehicle route layer

// Simple health check route
app.get("/", (req, res) => {
  res.json({ message: "Vehicle Service Management API is running" });
});

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
