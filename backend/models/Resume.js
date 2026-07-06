const mongoose = require("mongoose");

const resumeSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  fileName: {
    type: String,
    required: true,
  },
  ATS_score: {
    type: Number,
    default: 0,
  },
  detectedSkills: [String],
  strengths: [String],
  missing_skills: [String],
  improvements: [String],
  job_suggestions: [
    {
      title: String,
      matchPercentage: Number,
      matchedSkills: [String],
      platforms: [
        {
          platform: String,
          url: String,
        },
      ],
    },
  ],
  course_suggestions: [
    {
      skill: String,
      name: String,
      platform: String,
      url: String,
      difficulty: String,
      free: Boolean,
    },
  ],
  study_topics: [String],
  dominantCategory: String,
  studyRoadmap: String,
  uploadedAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Resume", resumeSchema);