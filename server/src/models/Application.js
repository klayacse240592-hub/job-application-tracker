const mongoose = require("mongoose");

const APPLICATION_STATUSES = ["Applied", "Interview", "Offer", "Rejected"];

const applicationSchema = new mongoose.Schema(
  {
    company: {
      type: String,
      required: [true, "Company is required"],
      trim: true,
      maxlength: [100, "Company must be 100 characters or fewer"],
    },
    role: {
      type: String,
      required: [true, "Role is required"],
      trim: true,
      maxlength: [100, "Role must be 100 characters or fewer"],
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
      maxlength: [500, "Notes must be 500 characters or fewer"],
    },
  },
  { timestamps: true }
);

module.exports = {
  APPLICATION_STATUSES,
  Application: mongoose.model("Application", applicationSchema),
};
