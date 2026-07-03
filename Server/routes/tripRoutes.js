import express from "express";
import Trip from "../models/trip.js";
import auth from "../middleware/auth.js";

const router = express.Router();

// ➕ CREATE TRIP (🔐 SECURE)
router.post("/create", auth, async (req, res) => {
  try {
    const trip = new Trip({
      ...req.body,
      userId: req.user.id   // 👈 IMPORTANT CHANGE
    });

    const savedTrip = await trip.save();
    res.json(savedTrip);
  } catch (err) {
    res.status(500).json(err);
  }
});

// 📄 GET USER TRIPS (🔐 SECURE)
router.get("/", auth, async (req, res) => {
  try {
    const trips = await Trip.find({ userId: req.user.id }); // 👈 CHANGE
    res.json(trips);
  } catch (err) {
    res.status(500).json(err);
  }
});

// ✏️ UPDATE TRIP (🔐 SECURE)
router.put("/update/:id", auth, async (req, res) => {
  try {
    const updatedTrip = await Trip.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updatedTrip);
  } catch (err) {
    res.status(500).json(err);
  }
});

// ❌ DELETE TRIP (🔐 SECURE)
router.delete("/delete/:id", auth, async (req, res) => {
  try {
    await Trip.findByIdAndDelete(req.params.id);
    res.send("Trip deleted successfully");
  } catch (err) {
    res.status(500).json(err);
  }
});

export default router;