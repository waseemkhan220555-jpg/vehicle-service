const Customer = require("../models/Customer");

// Add a new customer
const createCustomer = async (req, res) => {
  try {
    const newCustomer = new Customer(req.body);
    await newCustomer.save();
    res.status(201).json({ message: "Customer added!", customer: newCustomer });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get all customers
const getCustomers = async (req, res) => {
  try {
    const list = await Customer.find();
    res.status(200).json(list);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  createCustomer,
  getCustomers
};
