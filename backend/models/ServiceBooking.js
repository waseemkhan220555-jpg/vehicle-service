const mongoose = require("mongoose");

const serviceBookingSchema = new mongoose.Schema(
  {
    vehicle: { 
      type: mongoose.Schema.Types.ObjectId, 
      ref: "Vehicle", 
      required: true 
    },
    serviceType: { type: String, required: true }, // e.g., Oil Change, Brake Repair
    cost: { type: Number, required: true },
    bookingDate: { type: Date, required: true },
    status: { 
      type: String, 
      enum: ["Pending", "In Progress", "Completed", "Canceled"], 
      default: "Pending" 
    },
    description: { type: String }
  },
  { timestamps: true }
);

module.exports = mongoose.model("ServiceBooking", serviceBookingSchema);
