const ServiceBooking = require("../models/servicebooking");

// Action 1: Create a brand new vehicle work order booking entry
const createBooking = async (req, res) => {
  try {
    const { vehicle, serviceType, cost, bookingDate, description } = req.body;
    const booking = new ServiceBooking({ vehicle, serviceType, cost, bookingDate, description });
    await booking.save();
    res.status(201).json({ message: "Service booking logged successfully! 🔧", booking });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Action 2: Fetch all maintenance logs across the system fleet
const getBookings = async (req, res) => {
  try {
    const bookings = await ServiceBooking.find()
      .populate({
        path: "vehicle",
        select: "plateNumber make model",
        populate: { path: "customer", select: "name phone" }
      });
    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { createBooking, getBookings };
