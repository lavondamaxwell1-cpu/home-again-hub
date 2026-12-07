const mongoose = require("mongoose");

const suggestionSchema = new mongoose.Schema(
  {
    resourceName: { type: String, required: true },
    category: { type: String, default: "" },
    details: { type: String, required: true },
    submittedBy: { type: String, default: "" },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Suggestion", suggestionSchema);
