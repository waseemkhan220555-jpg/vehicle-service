const express = require("express");
const cors = require("cors");
require("dotenv").config();
const connectDB = require("./config/database");
const customerRoutes = require("./routes/customerroutes");

const app = express();

// Connect to MongoDB
connectDB();

// Allow the React frontend to communicate with this server
app.use(cors({ origin: "http://localhost:5174" }));
app.use(express.json());

// Link our customer API endpoints
app.use("/api/customers", customerRoutes);

// Simple health check route
app.get("/", (req, res) => {
  res.json({ message: "Vehicle Service Management API is running" });
});

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
