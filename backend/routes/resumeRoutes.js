const express = require("express");
const router = express.Router();

const upload = require("../middleware/upload");
const authMiddleware = require("../middleware/authMiddleware");
const {
  uploadResume,
  getResumeHistory,
  getResumeById,
} = require("../controllers/resumeController");

router.post("/upload", authMiddleware, upload.single("resume"), uploadResume);
router.get("/history", authMiddleware, getResumeHistory);
router.get("/history/:id", authMiddleware, getResumeById);

module.exports = router;