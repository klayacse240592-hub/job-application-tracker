const mongoose = require("mongoose");

const APPLICATION_STATUSES = ["Applied", "Interview", "Offer", "Rejected"];

const applicationSchema = new mongoose.Schema(
  {
    company: {
      type: String,
      required: [true, "Company is required"],
      trim: true,
    },
    role: {
      type: String,
      required: [true, "Role is required"],
      trim: true,
    },
    status: {
      type: String,
      enum: APPLICATION_STATUSES,
      default: "Applied",
    },
    appliedDate: {
      type: Date,
      default: Date.now,
    },
    notes: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

module.exports = {
  APPLICATION_STATUSES,
  Application: mongoose.model("Application", applicationSchema),
};
