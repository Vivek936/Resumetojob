const fs = require("fs");
const Resume = require("../models/Resume");
const pdf = require("pdf-parse");
const analyzeResume = require("../utils/aiAnalyzer");

exports.getResumeHistory = async (req, res) => {
  try {
    const resumes = await Resume.find({ userId: req.userId }).sort({ uploadedAt: -1 });

    res.json({
      count: resumes.length,
      resumes,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getResumeById = async (req, res) => {
  try {
    const resume = await Resume.findOne({ _id: req.params.id, userId: req.userId });

    if (!resume) {
      return res.status(404).json({ message: "Resume not found" });
    }

    res.json({ resume });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.uploadResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    
    const data = await pdf(req.file.buffer);
    const resumeText = data.text;

    if (!resumeText || resumeText.trim().length < 50) {
      return res.status(400).json({ error: "Could not extract text from PDF. Please ensure it's a text-based PDF." });
    }

    
    const analysis = await analyzeResume(resumeText);

    
    const newResume = new Resume({
      userId: req.userId,
      fileName: req.file.originalname,
      ATS_score: analysis.ATS_score,
      detectedSkills: analysis.detectedSkills,
      strengths: analysis.strengths,
      missing_skills: analysis.missing_skills,
      improvements: analysis.improvements,
      job_suggestions: analysis.job_suggestions,
      course_suggestions: analysis.course_suggestions,
      study_topics: analysis.study_topics,
      dominantCategory: analysis.dominantCategory,
      studyRoadmap: analysis.studyRoadmap,
    });

    await newResume.save();

    res.json({
      message: "Resume uploaded and analyzed successfully",
      analysis,
      resumeId: newResume._id,
    });
  } catch (error) {
    console.error("Upload error:", error);
    res.status(500).json({ error: error.message });
  }
};
