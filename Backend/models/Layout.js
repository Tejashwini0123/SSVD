const mongoose = require("mongoose");

const layoutSchema = new mongoose.Schema({
  name: { type: String, required: true }, // e.g., "Layout 1"
  image: { type: String, required: true }, // image URL or filename
  booked: { type: [Number], default: [] }, // booked plots
  onHold: { type: [Number], default: [] }  // on hold plots
});

module.exports = mongoose.model("Layout", layoutSchema);
