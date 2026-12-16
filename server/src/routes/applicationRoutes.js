const express = require("express");
const {
  createApplication,
  deleteApplication,
  getApplicationById,
  getApplicationStats,
  getApplications,
  updateApplication,
  validateId,
} = require("../controllers/applicationController");

const router = express.Router();

router.post("/", createApplication);
router.get("/", getApplications);
router.get("/stats", getApplicationStats);
router.get("/:id", validateId, getApplicationById);
router.put("/:id", validateId, updateApplication);
router.delete("/:id", validateId, deleteApplication);

module.exports = router;
