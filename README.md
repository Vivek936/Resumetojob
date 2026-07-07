# ResumeAI - AI-Powered Resume Analyzer & Career Growth Platform

> Built with MERN Stack + AI  
> A full-stack web application that analyzes resumes using AI, gives ATS scores, suggests job openings across 8+ platforms, and recommends curated learning resources — all in under 10 seconds.

---

## Live Demo

🌐 [https://resumeto-job.vercel.app](https://resumeto-job.vercel.app)

## What Is This Project?

**ResumeAI** is a career-tech SaaS application for developers and job seekers. A user uploads their PDF resume, and the system:

1. Extracts raw text from the PDF using `pdf-parse`
2. Sends the text to **AI Engine** for deep semantic analysis
3. Returns a complete career report with:
   - **ATS Score** (0-100) — how well the resume passes Applicant Tracking Systems
   - **Detected technical skills** from the resume
   - **Strengths and weaknesses** of the resume
   - **Missing skills** with suggestions to learn them
   - **Actionable improvement tips** for higher ATS score
   - **Matched job roles** with direct apply links on LinkedIn, Naukri, Internshala, PMIY, Glassdoor, Indeed, Unstop, Hirist
   - **Curated courses** from Udemy, Coursera, YouTube, freeCodeCamp for missing skills
   - **10-topic study roadmap** ordered by priority for their domain
4. Saves the full analysis to **MongoDB Atlas**, linked to the user account
5. **History page** lets users track ATS score improvement over multiple uploads

---

### Tech Stack

* **Frontend:** React, Vite, Tailwind CSS, React Router, Axios
* **Backend:** Node.js, Express.js
* **Database:** MongoDB Atlas, Mongoose
* **Authentication:** JWT, bcrypt
* **AI & Processing:** Google Gemini API, pdf-parse
* **Deployment:** Vercel (Frontend), Render (Backend)

### Key Features

* AI-powered resume analysis
* ATS score generation
* Skill detection and improvement suggestions
* Personalized study roadmap
* Job recommendations across multiple platforms
* Curated learning resources
* Resume analysis history
* Secure JWT authentication
* Responsive modern UI

### Project Folder Structure
```text
resume-review-ai/
|
+-- backend/
|   |
|   +-- config/
|   |   +-- db.js                  # MongoDB connection with 5-retry auto-reconnect logic
|   |
|   +-- controllers/
|   |   +-- authController.js      # Register and Login business logic
|   |   +-- resumeController.js    # PDF upload, AI analysis, history retrieval
|   |
|   +-- middleware/
|   |   +-- authMiddleware.js      # JWT token verification for protected routes
|   |
|   +-- models/
|   |   +-- User.js                # Mongoose schema for users
|   |   +-- Resume.js              # Mongoose schema for resume analyses
|   |
|   +-- routes/
|   |   +-- authRoutes.js          # /api/auth/signup and /api/auth/login
|   |   +-- resumeRoutes.js        # /api/resume/upload and /api/resume/history
|   |
|   +-- utils/
|   |   +-- aiAnalyzer.js          # Core AI engine: AI integration + fallback scorer
|   |
|   +-- server.js                  # Express app entry point
|   +-- .env                       # Environment variables (never commit this)
|   +-- package.json               # Backend dependencies
|
+-- frontend/
    +-- src/
    |   +-- pages/
    |   |   +-- Hero.jsx           # Landing page: split hero, marquee logos, CTA
    |   |   +-- Login.jsx          # Login form with validation
    |   |   +-- Register.jsx       # Registration form
    |   |   +-- UploadResume.jsx   # Upload page + full AI analysis results display
    |   |   +-- Dashboard.jsx      # User stats dashboard
    |   |   +-- History.jsx        # Past resume uploads and analyses
    |   |   +-- Home.jsx           # Home redirect handler
    |   |   +-- About.jsx          # About page
    |   |
    |   +-- components/
    |   |   +-- Navbar.jsx         # Shared navigation bar
    |   |
    |   +-- services/
    |   |   +-- api.js             # Axios instance: base URL + JWT auth headers
    |   |
    |   +-- App.jsx                # React Router setup and route definitions
    |   +-- App.css                # Global CSS: slideLogos keyframe, marquee animation
    |   +-- index.css              # TailwindCSS base + design tokens
    |   +-- main.jsx               # React entry point
    |
    +-- index.html                 # HTML shell
    +-- vite.config.js             # Vite configuration
    +-- package.json               # Frontend dependencies
    +-- tailwind.config.js         # TailwindCSS configuration

```
---

## Created By

**Vivek Kumar**  
MERN Stack Developer | Full Stack Web Developer
