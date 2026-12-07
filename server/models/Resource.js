const mongoose = require("mongoose");

const resourceSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    category: { type: String, required: true },
    description: { type: String, required: true },
    address: { type: String, default: "" },
    phone: { type: String, default: "" },
    website: { type: String, default: "" },
    cost: { type: String, default: "Free" },
    serves: { type: String, default: "" },
    city: { type: String, default: "Columbia" },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Resource", resourceSchema);
