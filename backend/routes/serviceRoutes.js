const express = require("express");
const router = express.Router();
const { createBooking, getBookings } = require("../controllers/serviceController");

router.post("/", createBooking);
router.get("/", getBookings);

module.exports = router;
