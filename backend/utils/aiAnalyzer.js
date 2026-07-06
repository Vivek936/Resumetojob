const { GoogleGenerativeAI } = require("@google/generative-ai");

const JOB_PLATFORMS = {
  mern: [
    { platform: "LinkedIn", url: "https://www.linkedin.com/jobs/search/?keywords=MERN+Stack+Developer&location=India" },
    { platform: "Naukri", url: "https://www.naukri.com/mern-stack-developer-jobs" },
    { platform: "Internshala", url: "https://internshala.com/internships/mern-stack-development-internship" },
    { platform: "Indeed", url: "https://in.indeed.com/jobs?q=MERN+Stack+Developer&l=India" },
    { platform: "Unstop", url: "https://unstop.com/jobs?search=mern+stack" },
    { platform: "Hirist", url: "https://www.hirist.tech/jobs/mern-stack-developer" },
    { platform: "PMIY", url: "https://pminternship.mca.gov.in/" },
  ],
  frontend: [
    { platform: "LinkedIn", url: "https://www.linkedin.com/jobs/search/?keywords=Frontend+Developer+React&location=India" },
    { platform: "Naukri", url: "https://www.naukri.com/react-js-developer-jobs" },
    { platform: "Internshala", url: "https://internshala.com/internships/web-development-internship" },
    { platform: "Indeed", url: "https://in.indeed.com/jobs?q=React+Frontend+Developer&l=India" },
    { platform: "Glassdoor", url: "https://www.glassdoor.co.in/Job/india-frontend-developer-jobs-SRCH_IL.0,5_IN115_KO6,24.htm" },
    { platform: "Unstop", url: "https://unstop.com/jobs?search=frontend+developer" },
    { platform: "PMIY", url: "https://pminternship.mca.gov.in/" },
  ],
  fullstack: [
    { platform: "LinkedIn", url: "https://www.linkedin.com/jobs/search/?keywords=Full+Stack+Developer&location=India" },
    { platform: "Naukri", url: "https://www.naukri.com/full-stack-developer-jobs" },
    { platform: "Internshala", url: "https://internshala.com/internships/full-stack-development-internship" },
    { platform: "Indeed", url: "https://in.indeed.com/jobs?q=Full+Stack+Developer&l=India" },
    { platform: "AngelList", url: "https://wellfound.com/role/r/full-stack-engineer" },
    { platform: "Glassdoor", url: "https://www.glassdoor.co.in/Job/india-full-stack-developer-jobs-SRCH_IL.0,5_IN115_KO6,26.htm" },
    { platform: "PMIY", url: "https://pminternship.mca.gov.in/" },
  ],
  backend: [
    { platform: "LinkedIn", url: "https://www.linkedin.com/jobs/search/?keywords=Node.js+Backend+Developer&location=India" },
    { platform: "Naukri", url: "https://www.naukri.com/node-js-developer-jobs" },
    { platform: "Indeed", url: "https://in.indeed.com/jobs?q=Node.js+Backend+Developer&l=India" },
    { platform: "Hirist", url: "https://www.hirist.tech/jobs/nodejs-developer" },
    { platform: "Internshala", url: "https://internshala.com/internships/backend-development-internship" },
    { platform: "PMIY", url: "https://pminternship.mca.gov.in/" },
  ],
  python: [
    { platform: "LinkedIn", url: "https://www.linkedin.com/jobs/search/?keywords=Python+Developer&location=India" },
    { platform: "Naukri", url: "https://www.naukri.com/python-developer-jobs" },
    { platform: "Indeed", url: "https://in.indeed.com/jobs?q=Python+Developer&l=India" },
    { platform: "Glassdoor", url: "https://www.glassdoor.co.in/Job/india-python-developer-jobs-SRCH_IL.0,5_IN115_KO6,22.htm" },
    { platform: "PMIY", url: "https://pminternship.mca.gov.in/" },
  ],
  devops: [
    { platform: "LinkedIn", url: "https://www.linkedin.com/jobs/search/?keywords=DevOps+Engineer&location=India" },
    { platform: "Naukri", url: "https://www.naukri.com/devops-jobs" },
    { platform: "Indeed", url: "https://in.indeed.com/jobs?q=DevOps+Engineer&l=India" },
    { platform: "Glassdoor", url: "https://www.glassdoor.co.in/Job/india-devops-engineer-jobs-SRCH_IL.0,5_IN115_KO6,21.htm" },
    { platform: "Hirist", url: "https://www.hirist.tech/jobs/devops-engineer" },
    { platform: "PMIY", url: "https://pminternship.mca.gov.in/" },
  ],
  data: [
    { platform: "LinkedIn", url: "https://www.linkedin.com/jobs/search/?keywords=Data+Scientist&location=India" },
    { platform: "Naukri", url: "https://www.naukri.com/data-scientist-jobs" },
    { platform: "Indeed", url: "https://in.indeed.com/jobs?q=Data+Scientist&l=India" },
    { platform: "Kaggle", url: "https://www.kaggle.com/jobs" },
    { platform: "Glassdoor", url: "https://www.glassdoor.co.in/Job/india-data-scientist-jobs-SRCH_IL.0,5_IN115_KO6,20.htm" },
    { platform: "PMIY", url: "https://pminternship.mca.gov.in/" },
  ],
  mobile: [
    { platform: "LinkedIn", url: "https://www.linkedin.com/jobs/search/?keywords=React+Native+Developer&location=India" },
    { platform: "Naukri", url: "https://www.naukri.com/react-native-developer-jobs" },
    { platform: "Indeed", url: "https://in.indeed.com/jobs?q=React+Native+Developer&l=India" },
    { platform: "Internshala", url: "https://internshala.com/internships/mobile-app-development-internship" },
    { platform: "PMIY", url: "https://pminternship.mca.gov.in/" },
  ],
  general: [
    { platform: "LinkedIn", url: "https://www.linkedin.com/jobs/search/?keywords=Software+Engineer&location=India" },
    { platform: "Naukri", url: "https://www.naukri.com/software-developer-jobs" },
    { platform: "Internshala", url: "https://internshala.com/internships/software-development-internship" },
    { platform: "Indeed", url: "https://in.indeed.com/jobs?q=Software+Developer&l=India" },
    { platform: "Unstop", url: "https://unstop.com/jobs?search=software+developer" },
    { platform: "Glassdoor", url: "https://www.glassdoor.co.in/Job/india-software-engineer-jobs-SRCH_IL.0,5_IN115_KO6,23.htm" },
    { platform: "PMIY", url: "https://pminternship.mca.gov.in/" },
  ],
};

const COURSE_DATABASE = {
  "React": [
    { name: "React - The Complete Guide 2024", platform: "Udemy", url: "https://www.udemy.com/course/react-the-complete-guide-incl-redux/", difficulty: "Beginner → Advanced", free: false },
    { name: "Full React Course for Beginners", platform: "YouTube (FreeCodeCamp)", url: "https://www.youtube.com/watch?v=bMknfKXIFA8", difficulty: "Beginner", free: true },
    { name: "React Official Documentation", platform: "React.dev", url: "https://react.dev/learn", difficulty: "All Levels", free: true },
  ],
  "Node.js": [
    { name: "Node.js, Express, MongoDB Bootcamp", platform: "Udemy", url: "https://www.udemy.com/course/nodejs-express-mongodb-bootcamp/", difficulty: "Intermediate", free: false },
    { name: "Node.js Crash Course", platform: "YouTube (Traversy Media)", url: "https://www.youtube.com/watch?v=fBNz5xF-Kx4", difficulty: "Beginner", free: true },
    { name: "Backend APIs with Node.js", platform: "freeCodeCamp", url: "https://www.freecodecamp.org/learn/back-end-development-and-apis/", difficulty: "Beginner", free: true },
  ],
  "MongoDB": [
    { name: "MongoDB University M001 Basics", platform: "MongoDB University", url: "https://university.mongodb.com/courses/M001/about", difficulty: "Beginner", free: true },
    { name: "MongoDB Crash Course", platform: "YouTube (Web Dev Simplified)", url: "https://www.youtube.com/watch?v=ofme2o29ngU", difficulty: "Beginner", free: true },
    { name: "Complete MongoDB Guide", platform: "Udemy", url: "https://www.udemy.com/course/the-complete-developers-guide-to-mongodb/", difficulty: "Intermediate", free: false },
  ],
  "Docker": [
    { name: "Docker & Kubernetes: The Practical Guide", platform: "Udemy", url: "https://www.udemy.com/course/docker-kubernetes-the-practical-guide/", difficulty: "Intermediate", free: false },
    { name: "Docker Tutorial for Beginners", platform: "YouTube (TechWorld with Nana)", url: "https://www.youtube.com/watch?v=3c-iBn73dDE", difficulty: "Beginner", free: true },
  ],
  "AWS": [
    { name: "AWS Full Course 2024", platform: "YouTube (FreeCodeCamp)", url: "https://www.youtube.com/watch?v=ubCNZFQVeUs", difficulty: "Beginner", free: true },
    { name: "AWS Certified Developer Associate", platform: "Coursera", url: "https://www.coursera.org/professional-certificates/aws-cloud-solutions-architect", difficulty: "Advanced", free: false },
  ],
  "TypeScript": [
    { name: "TypeScript Full Course", platform: "YouTube (Traversy Media)", url: "https://www.youtube.com/watch?v=BCg4U1FzODs", difficulty: "Intermediate", free: true },
    { name: "Understanding TypeScript", platform: "Udemy", url: "https://www.udemy.com/course/understanding-typescript/", difficulty: "Intermediate", free: false },
  ],
  "Python": [
    { name: "Python for Everybody Specialization", platform: "Coursera", url: "https://www.coursera.org/specializations/python", difficulty: "Beginner", free: false },
    { name: "Python Full Course for Beginners", platform: "YouTube (Programming with Mosh)", url: "https://www.youtube.com/watch?v=_uQrJ0TkZlc", difficulty: "Beginner", free: true },
  ],
  "Machine Learning": [
    { name: "Machine Learning Specialization (Andrew Ng)", platform: "Coursera", url: "https://www.coursera.org/specializations/machine-learning-introduction", difficulty: "Intermediate", free: false },
    { name: "ML Full Course", platform: "YouTube (FreeCodeCamp)", url: "https://www.youtube.com/watch?v=NWONeJKn6kc", difficulty: "Intermediate", free: true },
  ],
  "Next.js": [
    { name: "Next.js 14 Full Course", platform: "YouTube (Vercel)", url: "https://www.youtube.com/watch?v=ZjAqacIC_3c", difficulty: "Intermediate", free: true },
    { name: "Next.js Official Tutorial", platform: "Next.js Docs", url: "https://nextjs.org/learn", difficulty: "Beginner", free: true },
  ],
  "GraphQL": [
    { name: "GraphQL Full Course", platform: "YouTube (FreeCodeCamp)", url: "https://www.youtube.com/watch?v=ed8SzALpx1Q", difficulty: "Intermediate", free: true },
    { name: "How to GraphQL", platform: "howtographql.com", url: "https://www.howtographql.com/", difficulty: "Beginner", free: true },
  ],
  "Kubernetes": [
    { name: "Kubernetes for Beginners", platform: "YouTube (TechWorld with Nana)", url: "https://www.youtube.com/watch?v=X48VuDVv0do", difficulty: "Intermediate", free: true },
    { name: "Certified Kubernetes Application Developer", platform: "Udemy", url: "https://www.udemy.com/course/certified-kubernetes-application-developer/", difficulty: "Advanced", free: false },
  ],
  "Git": [
    { name: "Git & GitHub Full Course", platform: "YouTube (Traversy Media)", url: "https://www.youtube.com/watch?v=SWYqp7iY_Tc", difficulty: "Beginner", free: true },
    { name: "Pro Git Book (Free)", platform: "git-scm.com", url: "https://git-scm.com/book/en/v2", difficulty: "All Levels", free: true },
  ],
  "default": [
    { name: "The Odin Project (Full Stack Free)", platform: "The Odin Project", url: "https://www.theodinproject.com/", difficulty: "Beginner → Advanced", free: true },
    { name: "CS50 - Harvard Computer Science", platform: "edX", url: "https://www.edx.org/course/introduction-computer-science-harvardx-cs50x", difficulty: "Beginner", free: true },
    { name: "freeCodeCamp Full Curriculum", platform: "freeCodeCamp", url: "https://www.freecodecamp.org/learn", difficulty: "Beginner → Advanced", free: true },
  ],
};

const getJobPlatforms = (skills = [], dominantCategory = "") => {
  const lowerSkills = skills.map((s) => s.toLowerCase());
  const lowerCat = dominantCategory.toLowerCase();

  if (lowerSkills.some((s) => ["react", "node.js", "mongodb", "express"].includes(s)) || lowerCat.includes("mern")) return JOB_PLATFORMS.mern;
  if (lowerCat.includes("data") || lowerSkills.some((s) => ["python", "machine learning", "tensorflow"].includes(s))) return JOB_PLATFORMS.data;
  if (lowerCat.includes("devops") || lowerSkills.some((s) => ["docker", "kubernetes", "aws"].includes(s))) return JOB_PLATFORMS.devops;
  if (lowerCat.includes("mobile") || lowerSkills.some((s) => ["react native", "flutter"].includes(s))) return JOB_PLATFORMS.mobile;
  if (lowerCat.includes("backend") || lowerSkills.includes("node.js")) return JOB_PLATFORMS.backend;
  if (lowerCat.includes("frontend") || lowerSkills.includes("react")) return JOB_PLATFORMS.frontend;
  if (lowerSkills.includes("python")) return JOB_PLATFORMS.python;
  return JOB_PLATFORMS.general;
};

const getCoursesForSkills = (missingSkills = []) => {
  const courses = [];
  const seen = new Set();

  for (const skill of missingSkills.slice(0, 6)) {
    const key = Object.keys(COURSE_DATABASE).find(
      (k) => k.toLowerCase() === skill.toLowerCase()
    ) || "default";
    const skillCourses = COURSE_DATABASE[key] || COURSE_DATABASE["default"];
    for (const course of skillCourses.slice(0, 2)) {
      const id = course.url;
      if (!seen.has(id)) {
        seen.add(id);
        courses.push({ skill, ...course });
      }
    }
  }
  return courses.slice(0, 10);
};

const analyzeWithGemini = async (resumeText) => {
  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

  const prompt = `You are an expert ATS (Applicant Tracking System) analyst and career coach. Analyze this resume text and return a detailed JSON response.

RESUME TEXT:
"""
${resumeText.substring(0, 8000)}
"""

Return ONLY a valid JSON object with this exact structure (no markdown, no explanation):
{
  "ATS_score": <number 0-100 based on: contact info 15pts, education 15pts, work/internship experience 25pts, technical skills 25pts, quantified achievements 10pts, formatting/sections 10pts>,
  "dominantCategory": "<one of: Frontend, Backend, Full Stack, DevOps, Data Science, Mobile, General>",
  "studyRoadmap": "<one of: Frontend Developer, Backend Developer, Full Stack Developer, DevOps Engineer, Data Science>",
  "detectedSkills": [<array of technical skills found in resume, max 20>],
  "strengths": [<array of 4-5 specific strengths found in this resume, be specific not generic>],
  "missing_skills": [<array of 6-8 important skills NOT found but relevant to their domain>],
  "improvements": [<array of 5-6 specific, actionable improvements for this resume>],
  "job_suggestions": [
    {
      "title": "<job role title>",
      "matchPercentage": <number 60-95>,
      "matchedSkills": [<skills from resume matching this role>]
    }
  ],
  "study_topics": [<array of 10 ordered study topics for their domain>]
}

Rules:
- ATS score must be realistic based on actual resume content
- Be specific and personalized, not generic
- job_suggestions should have 4-6 relevant roles
- study_topics should be ordered from basic to advanced
- detected skills should only include actual technical skills found in the text`;

  const result = await model.generateContent(prompt);
  const response = result.response.text();


  const cleaned = response
    .replace(/```json\n?/g, "")
    .replace(/```\n?/g, "")
    .trim();

  const parsed = JSON.parse(cleaned);
  return parsed;
};

const fallbackAnalyze = (text) => {
  const lower = text.toLowerCase();
  let score = 0;


  if (/[\w.+-]+@[\w-]+\.[a-z]{2,}/i.test(lower)) score += 5;
  if (/(\+\d{1,3}[\s-]?)?\d{8,15}/.test(lower)) score += 4;
  if (/linkedin\.com\/in\//.test(lower)) score += 5;
  if (/github\.com\//.test(lower)) score += 5;


  if (/\b(b\.?tech|bca|mca|bsc|bachelor|master|b\.?e)\b/i.test(lower)) score += 8;
  if (/\b(cgpa|gpa|percentage|university|college)\b/i.test(lower)) score += 7;


  if (/\b(internship|experience|worked|developed|built)\b/i.test(lower)) score += 10;
  if (/\b(project|github|deployed|implemented)\b/i.test(lower)) score += 10;
  if (/\d+\s*(%|users?|clients?|months?)/gi.test(lower)) score += 5;


  const skillKeywords = ["javascript", "react", "node", "python", "java", "mongodb", "sql", "git", "html", "css", "express", "typescript", "docker", "aws"];
  const found = skillKeywords.filter((s) => lower.includes(s));
  score += Math.min(found.length * 2, 25);


  const nums = (lower.match(/\d+\s*(%|percent|users?|projects?|k\b)/gi) || []).length;
  score += Math.min(nums * 3, 10);


  if (/\b(objective|summary|profile)\b/i.test(lower)) score += 3;
  if (/\b(skills|technologies)\b/i.test(lower)) score += 3;
  if (/\b(certification|achievement)\b/i.test(lower)) score += 4;

  return {
    ATS_score: Math.max(35, Math.min(100, score)),
    dominantCategory: found.includes("react") ? "Frontend" : found.includes("node") ? "Backend" : "Full Stack",
    studyRoadmap: "Full Stack Developer",
    detectedSkills: found,
    strengths: ["Resume structure present", "Technical skills listed", "Educational background included"],
    missing_skills: ["Docker", "AWS", "TypeScript", "Redis", "CI/CD", "Kubernetes"],
    improvements: ["Add quantified achievements with numbers", "Include GitHub profile link", "Add a professional summary"],
    job_suggestions: [
      { title: "Full Stack Developer", matchPercentage: 70, matchedSkills: found.slice(0, 3) },
      { title: "Software Engineer", matchPercentage: 65, matchedSkills: found.slice(0, 2) },
    ],
    study_topics: [
      "Data Structures & Algorithms",
      "System Design Basics",
      "REST API Design",
      "Database Design (SQL + NoSQL)",
      "Docker Containerization",
      "CI/CD Pipelines",
      "Cloud Basics (AWS/GCP)",
      "Authentication (JWT, OAuth)",
      "Testing (Jest, Postman)",
      "Code Review Best Practices",
    ],
  };
};

const analyzeResume = async (resumeText) => {
  let baseAnalysis;


  if (process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY.length > 10) {
    try {
      console.log("🤖 Running Gemini AI analysis...");
      baseAnalysis = await analyzeWithGemini(resumeText);
      console.log("✅ Gemini analysis complete. ATS Score:", baseAnalysis.ATS_score);
    } catch (err) {
      console.error("⚠️ Gemini failed, using keyword fallback:", err.message);
      baseAnalysis = fallbackAnalyze(resumeText);
    }
  } else {
    console.log("📊 Using keyword-based ATS analyzer...");
    baseAnalysis = fallbackAnalyze(resumeText);
  }


  const jobPlatforms = getJobPlatforms(baseAnalysis.detectedSkills, baseAnalysis.dominantCategory);

  const job_suggestions = (baseAnalysis.job_suggestions || []).map((job, i) => ({
    ...job,
    platforms: jobPlatforms.slice(0, i === 0 ? 7 : 4),
  }));


  const course_suggestions = getCoursesForSkills(baseAnalysis.missing_skills || []);

  return {
    ...baseAnalysis,
    job_suggestions,
    course_suggestions,
  };
};

module.exports = analyzeResume;