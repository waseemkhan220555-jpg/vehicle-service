const Vehicle = require("../models/Vehicle");

// Action 1: Add a vehicle to a customer
const createVehicle = async (req, res) => {
  try {
    const { customer, plateNumber, make, model, year } = req.body;
    const vehicle = new Vehicle({ customer, plateNumber, make, model, year });
    await vehicle.save();
    res.status(201).json({ message: "Vehicle added successfully! 🚗", vehicle });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Action 2: Get all vehicles
const getVehicles = async (req, res) => {
  try {
    const vehicles = await Vehicle.find().populate("customer", "name email");
    res.status(200).json(vehicles);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { createVehicle, getVehicles };
