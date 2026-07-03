import mongoose from "mongoose";

const tripSchema = new mongoose.Schema({
  userId: String,        // kis user ka trip hai
  destination: String,
  budget: Number,
  startDate: String,
  endDate: String
});

export default mongoose.model("Trip", tripSchema);