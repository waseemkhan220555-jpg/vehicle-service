const mongoose = require("mongoose");

const vehicleSchema = new mongoose.Schema(
  {
    customer: { 
      type: mongoose.Schema.Types.ObjectId, 
      ref: "Customer", 
      required: true 
    },
    plateNumber: { type: String, required: true, unique: true },
    make: { type: String, required: true }, 
    model: { type: String, required: true }, 
    year: { type: Number }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Vehicle", vehicleSchema);
