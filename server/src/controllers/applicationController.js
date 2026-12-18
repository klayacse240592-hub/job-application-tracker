const mongoose = require("mongoose");
const {
  APPLICATION_STATUSES,
  Application,
} = require("../models/Application");

const editableFields = ["company", "role", "status", "appliedDate", "notes"];

function validateApplicationInput(body, { partial = false } = {}) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return "Request body must be a JSON object";
  }

  const fields = Object.keys(body);
  if (fields.some((field) => !editableFields.includes(field))) {
    return "Request contains unsupported fields";
  }

  if (!partial && (!fields.includes("company") || !fields.includes("role"))) {
    return "Company and role are required";
  }

  for (const field of ["company", "role"]) {
    if (fields.includes(field) && (typeof body[field] !== "string" || !body[field].trim())) {
      return `${field} must be a non-empty string`;
    }
  }

  for (const [field, maxLength] of [["company", 100], ["role", 100], ["notes", 500]]) {
    if (fields.includes(field) && typeof body[field] === "string" && body[field].length > maxLength) {
      const label = field === "notes" ? "Notes" : field[0].toUpperCase() + field.slice(1);
      return `${label} must be ${maxLength} characters or fewer`;
    }
  }

  if (fields.includes("status") && !APPLICATION_STATUSES.includes(body.status)) {
    return `Status must be one of: ${APPLICATION_STATUSES.join(", ")}`;
  }

  if (fields.includes("notes") && typeof body.notes !== "string") {
    return "Notes must be a string";
  }

  if (fields.includes("appliedDate")) {
    const date = new Date(body.appliedDate);
    if (!Number.isFinite(date.getTime())) {
      return "Applied date must be a valid date";
    }
  }

  if (partial && fields.length === 0) {
    return "At least one field is required";
  }

  return null;
}

function validateId(req, res, next) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: "Invalid application ID" });
  }
  next();
}

async function createApplication(req, res, next) {
  const validationError = validateApplicationInput(req.body);
  if (validationError) {
    return res.status(400).json({ message: validationError });
  }

  try {
    const application = await Application.create(req.body);
    res.status(201).json(application);
  } catch (error) {
    next(error);
  }
}

async function getApplications(req, res, next) {
  const { status } = req.query;
  if (status !== undefined && !APPLICATION_STATUSES.includes(status)) {
    return res.status(400).json({
      message: `Status must be one of: ${APPLICATION_STATUSES.join(", ")}`,
    });
  }

  try {
    const filter = status ? { status } : {};
    const applications = await Application.find(filter).sort({ appliedDate: -1 });
    res.json(applications);
  } catch (error) {
    next(error);
  }
}

async function getApplicationStats(req, res, next) {
  try {
    const counts = await Application.aggregate([
      { $group: { _id: "$status", count: { $sum: 1 } } },
    ]);
    const stats = Object.fromEntries(
      APPLICATION_STATUSES.map((status) => [status, 0])
    );
    counts.forEach(({ _id, count }) => {
      stats[_id] = count;
    });
    res.json(stats);
  } catch (error) {
    next(error);
  }
}

async function getApplicationById(req, res, next) {
  try {
    const application = await Application.findById(req.params.id);
    if (!application) {
      return res.status(404).json({ message: "Application not found" });
    }
    res.json(application);
  } catch (error) {
    next(error);
  }
}

async function updateApplication(req, res, next) {
  const validationError = validateApplicationInput(req.body, { partial: true });
  if (validationError) {
    return res.status(400).json({ message: validationError });
  }

  try {
    const application = await Application.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!application) {
      return res.status(404).json({ message: "Application not found" });
    }
    res.json(application);
  } catch (error) {
    next(error);
  }
}

async function deleteApplication(req, res, next) {
  try {
    const application = await Application.findByIdAndDelete(req.params.id);
    if (!application) {
      return res.status(404).json({ message: "Application not found" });
    }
    res.json({ message: "Application deleted successfully" });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  createApplication,
  deleteApplication,
  getApplicationById,
  getApplicationStats,
  getApplications,
  updateApplication,
  validateId,
};
