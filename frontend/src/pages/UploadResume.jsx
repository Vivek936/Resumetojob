import { useState, useRef, useCallback } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import Navbar from "../components/Navbar";

const ScoreRing = ({ score }) => {
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  const getColor = () => {
    if (score >= 75) return "#10b981";
    if (score >= 50) return "#f59e0b";
    return "#ef4444";
  };

  const getLabel = () => {
    if (score >= 80) return "Excellent 🏆";
    if (score >= 65) return "Good 👍";
    if (score >= 50) return "Average 📊";
    return "Needs Work 🔧";
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative" style={{ width: 180, height: 180 }}>
        <svg width="180" height="180" viewBox="0 0 180 180">
          
          <circle cx="90" cy="90" r={radius} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="12" />
          
          <circle
            cx="90"
            cy="90"
            r={radius}
            fill="none"
            stroke={getColor()}
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            transform="rotate(-90 90 90)"
            style={{
              transition: "stroke-dashoffset 1.5s cubic-bezier(0.4,0,0.2,1)",
              filter: `drop-shadow(0 0 12px ${getColor()})`,
            }}
          />
          
          <circle
            cx="90"
            cy="90"
            r={radius}
            fill="none"
            stroke={getColor()}
            strokeWidth="1"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            transform="rotate(-90 90 90)"
            opacity="0.3"
            style={{ transition: "stroke-dashoffset 1.5s cubic-bezier(0.4,0,0.2,1)" }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-4xl font-extrabold text-white">{score}</span>
          <span className="text-xs text-slate-400 font-medium">ATS Score</span>
        </div>
      </div>
      <div className="flex flex-col items-center">
        <span className="text-lg font-semibold" style={{ color: getColor() }}>{getLabel()}</span>
        <div className="mt-2 flex items-center gap-2 text-xs text-slate-500">
          <span>0</span>
          <div className="w-32 h-1.5 rounded-full bg-gradient-to-r from-red-500 via-yellow-500 to-green-500 relative">
            <div
              className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-white border-2 border-current shadow-lg transition-all duration-1000"
              style={{ left: `calc(${score}% - 6px)`, borderColor: getColor() }}
            />
          </div>
          <span>100</span>
        </div>
      </div>
    </div>
  );
};

const getPlatformClass = (platform) => {
  const p = platform.toLowerCase();
  if (p.includes("linkedin")) return "platform-linkedin";
  if (p.includes("udemy")) return "platform-udemy";
  if (p.includes("coursera")) return "platform-coursera";
  if (p.includes("youtube")) return "platform-youtube";
  if (p.includes("freecodecamp") || p.includes("fcc")) return "platform-freecodecamp";
  if (p.includes("naukri")) return "platform-naukri";
  return "platform-default";
};

const JobCard = ({ job, index }) => (
  <div className="glass-card p-6" style={{ animationDelay: `${index * 0.08}s` }}>
    <div className="flex items-start justify-between gap-4 mb-4">
      <div>
        <h3 className="text-base font-bold text-white mb-1">{job.title}</h3>
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs text-slate-400">Match:</span>
          <div className="flex items-center gap-1.5">
            <div className="w-20 h-1.5 rounded-full bg-slate-700 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-purple-500 to-cyan-500"
                style={{ width: `${job.matchPercentage}%` }}
              />
            </div>
            <span className="text-xs font-semibold text-purple-300">{job.matchPercentage}%</span>
          </div>
        </div>
      </div>
      <div className="shrink-0 w-10 h-10 rounded-lg bg-purple-500/15 border border-purple-500/20 flex items-center justify-center text-xl">
        💼
      </div>
    </div>

    
    {job.matchedSkills?.length > 0 && (
      <div className="flex flex-wrap gap-1.5 mb-4">
        {job.matchedSkills.map((s, i) => (
          <span key={i} className="skill-badge detected text-xs">✓ {s}</span>
        ))}
      </div>
    )}

    
    <div className="flex flex-wrap gap-2">
      {job.platforms?.map((p, i) => (
        <a
          key={i}
          href={p.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`platform-badge ${getPlatformClass(p.platform)} flex items-center gap-1 hover:scale-105 transition-transform cursor-pointer`}
          title={`Apply on ${p.platform}`}
        >
          {p.platform}
          <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3"/>
          </svg>
        </a>
      ))}
    </div>
  </div>
);

const CourseCard = ({ course, index }) => (
  <div className="glass-card p-5 flex gap-4 items-start" style={{ animationDelay: `${index * 0.06}s` }}>
    <div className="shrink-0 w-11 h-11 rounded-xl bg-gradient-to-br from-purple-600/25 to-cyan-600/25 border border-purple-500/20 flex items-center justify-center text-xl">
      📖
    </div>
    <div className="flex-1 min-w-0">
      <div className="flex items-start justify-between gap-2 mb-1.5">
        <h3 className="text-sm font-bold text-white leading-snug">{course.name}</h3>
        {course.free && (
          <span className="shrink-0 px-2 py-0.5 text-xs font-bold rounded-full bg-green-500/15 text-green-400 border border-green-500/20">
            FREE
          </span>
        )}
      </div>
      <div className="flex items-center gap-2 flex-wrap mb-3">
        <span className={`platform-badge ${getPlatformClass(course.platform)}`}>{course.platform}</span>
        <span className="text-xs text-slate-500 flex items-center gap-1">
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 20h9M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
          </svg>
          {course.difficulty}
        </span>
        <span className="skill-badge neutral text-xs">{course.skill}</span>
      </div>
      <a
        href={course.url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-semibold text-white bg-purple-600/25 hover:bg-purple-600/45 border border-purple-500/30 rounded-lg transition-all duration-200"
      >
        Start Learning
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <path d="M5 12h14M12 5l7 7-7 7"/>
        </svg>
      </a>
    </div>
  </div>
);

const UploadResume = () => {
  const [file, setFile] = useState(null);
  const [dragging, setDragging] = useState(false);
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState(null);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("overview");
  const fileRef = useRef();

  const tabs = [
    { id: "overview", label: "Overview", icon: "📊" },
    { id: "jobs", label: "Job Matches", icon: "💼" },
    { id: "courses", label: "Courses", icon: "📚" },
    { id: "roadmap", label: "Study Roadmap", icon: "🗺️" },
  ];

  const onDragOver = useCallback((e) => { e.preventDefault(); setDragging(true); }, []);
  const onDragLeave = useCallback(() => setDragging(false), []);
  const onDrop = useCallback((e) => {
    e.preventDefault();
    setDragging(false);
    const dropped = e.dataTransfer.files[0];
    if (dropped?.type === "application/pdf") setFile(dropped);
    else setError("Please upload a PDF file only.");
  }, []);

  const handleUpload = async () => {
    if (!file) { setError("Please select a PDF file first."); return; }
    setError("");
    setLoading(true);
    setAnalysis(null);
    const formData = new FormData();
    formData.append("resume", file);
    try {
      const res = await API.post("/resume/upload", formData);
      setAnalysis(res.data.analysis);
      setActiveTab("overview");
    } catch (err) {
      const msg = err.response?.data?.error || err.response?.data?.message || "Upload failed. Please try again.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050816] bg-grid text-white">
      <div className="fixed top-1/4 left-1/3 w-80 h-80 bg-purple-700/12 rounded-full blur-3xl pointer-events-none z-0" />
      <div className="fixed bottom-1/4 right-1/4 w-64 h-64 bg-cyan-700/10 rounded-full blur-3xl pointer-events-none z-0" />

      <Navbar />

      <div className="relative z-10 max-w-5xl mx-auto px-6 pt-28 pb-20">

        
        <div className="text-center mb-10 animate-fadeInUp" style={{ opacity: 0 }}>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-300 text-xs font-medium mb-4">
            🎯 Smart ATS Analysis Engine
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-3">
            Analyze Your <span className="gradient-text">Resume</span>
          </h1>
          <p className="text-slate-400 max-w-xl mx-auto">
            Upload your PDF resume and get an instant ATS score, matched jobs, curated courses, and your personalized study roadmap.
          </p>
        </div>

        
        <div className="glass-card p-8 mb-8 animate-fadeInUp delay-100" style={{ opacity: 0 }}>
          <div
            className={`drop-zone p-10 text-center cursor-pointer transition-all duration-300 ${dragging ? "drag-active" : ""}`}
            onDragOver={onDragOver}
            onDragLeave={onDragLeave}
            onDrop={onDrop}
            onClick={() => fileRef.current?.click()}
          >
            <input
              ref={fileRef}
              type="file"
              accept=".pdf"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files[0];
                if (f) { setFile(f); setError(""); }
              }}
            />

            {file ? (
              <div className="flex flex-col items-center gap-3">
                <div className="w-16 h-16 rounded-2xl bg-green-500/15 border border-green-500/25 flex items-center justify-center text-3xl">
                  📄
                </div>
                <p className="text-green-400 font-semibold">{file.name}</p>
                <p className="text-slate-500 text-sm">{(file.size / 1024).toFixed(0)} KB · PDF</p>
                <button
                  onClick={(e) => { e.stopPropagation(); setFile(null); setAnalysis(null); }}
                  className="text-xs text-red-400 hover:text-red-300 mt-1 transition-colors"
                >
                  Remove file
                </button>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-3">
                <div className={`w-20 h-20 rounded-2xl border-2 border-dashed flex items-center justify-center text-4xl transition-all duration-300 ${dragging ? "border-purple-400 bg-purple-500/15" : "border-slate-600"}`}>
                  {dragging ? "📥" : "📤"}
                </div>
                <div>
                  <p className="text-slate-300 font-semibold mb-1">
                    {dragging ? "Drop it here!" : "Drag & drop your resume"}
                  </p>
                  <p className="text-slate-500 text-sm">or <span className="text-purple-400 underline underline-offset-2">browse files</span></p>
                </div>
                <p className="text-xs text-slate-600">PDF only · Max 5 MB</p>
              </div>
            )}
          </div>

          {error && (
            <div className="mt-4 px-4 py-3 rounded-lg bg-red-500/10 border border-red-500/25 text-red-400 text-sm flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/>
              </svg>
              {error}
            </div>
          )}

          <button
            id="upload-submit"
            onClick={handleUpload}
            disabled={loading || !file}
            className="mt-6 w-full py-4 text-base font-bold text-white rounded-xl btn-primary flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <div className="spinner" />
                Analyzing your resume...
              </>
            ) : (
              <>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M9 11l3 3L22 4"/>
                  <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>
                </svg>
                Analyze Resume & Get Report
              </>
            )}
          </button>
        </div>

        
        {analysis && (
          <div className="animate-fadeInUp" style={{ opacity: 0 }}>

            
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="glass-card p-8 flex flex-col items-center justify-center">
                <ScoreRing score={analysis.ATS_score} />
              </div>

              <div className="md:col-span-2 glass-card p-6 flex flex-col justify-center">
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-2xl">🎯</span>
                  <h2 className="text-xl font-bold text-white">Analysis Summary</h2>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 rounded-lg bg-purple-500/8 border border-purple-500/15">
                    <p className="text-xs text-slate-400 mb-0.5">Dominant Category</p>
                    <p className="text-sm font-semibold text-purple-300">{analysis.dominantCategory || "Full Stack"}</p>
                  </div>
                  <div className="p-3 rounded-lg bg-cyan-500/8 border border-cyan-500/15">
                    <p className="text-xs text-slate-400 mb-0.5">Suggested Roadmap</p>
                    <p className="text-sm font-semibold text-cyan-300">{analysis.studyRoadmap || "Full Stack Developer"}</p>
                  </div>
                  <div className="p-3 rounded-lg bg-green-500/8 border border-green-500/15">
                    <p className="text-xs text-slate-400 mb-0.5">Skills Detected</p>
                    <p className="text-sm font-semibold text-green-300">{analysis.detectedSkills?.length || 0} technologies</p>
                  </div>
                  <div className="p-3 rounded-lg bg-yellow-500/8 border border-yellow-500/15">
                    <p className="text-xs text-slate-400 mb-0.5">Job Matches Found</p>
                    <p className="text-sm font-semibold text-yellow-300">{analysis.job_suggestions?.length || 0} roles</p>
                  </div>
                </div>

                
                {analysis.detectedSkills?.length > 0 && (
                  <div className="mt-4">
                    <p className="text-xs text-slate-500 mb-2 uppercase tracking-wider">Detected in your resume</p>
                    <div className="flex flex-wrap gap-1.5">
                      {analysis.detectedSkills.slice(0, 12).map((s, i) => (
                        <span key={i} className="skill-badge detected">{s}</span>
                      ))}
                      {analysis.detectedSkills.length > 12 && (
                        <span className="skill-badge neutral">+{analysis.detectedSkills.length - 12} more</span>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>

            
            <div className="flex flex-wrap gap-2 mb-6 p-1 glass rounded-2xl w-fit">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`tab-pill flex items-center gap-1.5 ${activeTab === tab.id ? "active" : ""}`}
                >
                  <span>{tab.icon}</span>
                  <span>{tab.label}</span>
                  {tab.id === "jobs" && analysis.job_suggestions?.length > 0 && (
                    <span className="w-5 h-5 flex items-center justify-center rounded-full bg-white/15 text-xs font-bold">
                      {analysis.job_suggestions.length}
                    </span>
                  )}
                </button>
              ))}
            </div>

            
            {activeTab === "overview" && (
              <div className="grid md:grid-cols-3 gap-6">

                
                <div className="glass-card p-6">
                  <h3 className="text-base font-bold text-green-400 flex items-center gap-2 mb-4">
                    <span>💪</span> Strengths
                  </h3>
                  <ul className="space-y-3">
                    {analysis.strengths?.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-slate-300">
                        <span className="mt-0.5 shrink-0 w-5 h-5 rounded-full bg-green-500/15 border border-green-500/25 flex items-center justify-center text-green-400 text-xs">✓</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                
                <div className="glass-card p-6">
                  <h3 className="text-base font-bold text-red-400 flex items-center gap-2 mb-4">
                    <span>⚠️</span> Missing Skills
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {analysis.missing_skills?.map((item, i) => (
                      <span key={i} className="skill-badge missing">{item}</span>
                    ))}
                  </div>
                  <p className="text-xs text-slate-500 mt-3">These skills are in high demand. Learning them will boost your ATS score significantly.</p>
                </div>

                
                <div className="glass-card p-6">
                  <h3 className="text-base font-bold text-yellow-400 flex items-center gap-2 mb-4">
                    <span>🛠️</span> Action Items
                  </h3>
                  <ul className="space-y-3">
                    {analysis.improvements?.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-slate-300">
                        <span className="mt-0.5 shrink-0 w-5 h-5 rounded-full bg-yellow-500/15 border border-yellow-500/25 flex items-center justify-center text-yellow-400 text-xs">{i + 1}</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            
            {activeTab === "jobs" && (
              <div>
                <div className="flex items-center justify-between mb-5">
                  <h2 className="text-xl font-bold text-white">
                    {analysis.job_suggestions?.length} Matching Job Roles
                  </h2>
                  <span className="text-xs text-slate-500">Based on your detected skills</span>
                </div>
                {analysis.job_suggestions?.length === 0 ? (
                  <div className="glass-card p-12 text-center">
                    <p className="text-slate-400">No strong job matches found. Try improving your skill section.</p>
                  </div>
                ) : (
                  <div className="grid md:grid-cols-2 gap-4">
                    {analysis.job_suggestions?.map((job, i) => (
                      <JobCard key={i} job={job} index={i} />
                    ))}
                  </div>
                )}
              </div>
            )}

            
            {activeTab === "courses" && (
              <div>
                <div className="flex items-center justify-between mb-5">
                  <h2 className="text-xl font-bold text-white">
                    Recommended Learning Paths
                  </h2>
                  <span className="text-xs text-slate-500">Curated for your skill gaps</span>
                </div>
                <div className="space-y-4">
                  {analysis.course_suggestions?.map((course, i) => (
                    <CourseCard key={i} course={course} index={i} />
                  ))}
                </div>
                {analysis.course_suggestions?.length === 0 && (
                  <div className="glass-card p-12 text-center">
                    <p className="text-slate-400">You're already covering the key skills! Keep learning.</p>
                  </div>
                )}
              </div>
            )}

            {/* ── Tab: Study Roadmap ────────────────── */}
            {activeTab === "roadmap" && (
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div>
                    <h2 className="text-xl font-bold text-white">
                      {analysis.studyRoadmap} — Study Roadmap
                    </h2>
                    <p className="text-slate-400 text-sm mt-0.5">
                      Master these topics in order to become a top-tier candidate
                    </p>
                  </div>
                </div>

                <div className="relative">
                  {/* Timeline line */}
                  <div className="absolute left-5 top-4 bottom-4 w-px bg-gradient-to-b from-purple-600 via-indigo-600 to-cyan-600 opacity-40" />

                  <div className="space-y-4">
                    {analysis.study_topics?.map((topic, i) => (
                      <div key={i} className="glass-card p-5 pl-14 relative animate-fadeInLeft" style={{ opacity: 0, animationDelay: `${i * 0.07}s` }}>
                        <div className="absolute left-2.5 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-gradient-to-br from-purple-600 to-indigo-600 flex items-center justify-center text-xs font-bold text-white shadow-lg shadow-purple-900/30">
                          {i + 1}
                        </div>
                        <p className="text-slate-200 font-medium text-sm">{topic}</p>
                        <div className="mt-2 flex flex-wrap gap-2">
                          <a
                            href={`https://www.youtube.com/results?search_query=${encodeURIComponent(topic + " tutorial")}`}
                            target="_blank" rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs text-red-400 hover:text-red-300 transition-colors"
                          >
                            <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/></svg>
                            YouTube
                          </a>
                          <a
                            href={`https://www.google.com/search?q=${encodeURIComponent(topic + " best course 2024")}`}
                            target="_blank" rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs text-blue-400 hover:text-blue-300 transition-colors"
                          >
                            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
                            Search Courses
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* CTA bottom */}
            <div className="mt-8 glass-card p-6 flex flex-col md:flex-row items-center justify-between gap-4">
              <div>
                <p className="text-white font-semibold">Save your analysis to history?</p>
                <p className="text-slate-400 text-sm">Your results are saved. View them anytime in your history.</p>
              </div>
              <div className="flex gap-3">
                <Link
                  to="/history"
                  className="px-5 py-2.5 text-sm font-semibold text-white border border-slate-700 hover:border-purple-500/50 rounded-xl transition-all"
                >
                  View History
                </Link>
                <button
                  onClick={() => { setFile(null); setAnalysis(null); setActiveTab("overview"); }}
                  className="px-5 py-2.5 text-sm font-semibold text-white btn-primary rounded-xl"
                >
                  Analyze Another
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default UploadResume;
