import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";
import Navbar from "../components/Navbar";

const getScoreColor = (score) => {
  if (score >= 75) return "text-green-400";
  if (score >= 50) return "text-yellow-400";
  return "text-red-400";
};

const getScoreBg = (score) => {
  if (score >= 75) return "from-green-600/20 to-emerald-600/10 border-green-500/20";
  if (score >= 50) return "from-yellow-600/20 to-orange-600/10 border-yellow-500/20";
  return "from-red-600/20 to-rose-600/10 border-red-500/20";
};

const getScoreLabel = (score) => {
  if (score >= 80) return "Excellent";
  if (score >= 65) return "Good";
  if (score >= 50) return "Average";
  return "Needs Work";
};

const HistoryCard = ({ item, index }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      className={`glass-card overflow-hidden animate-fadeInUp`}
      style={{ opacity: 0, animationDelay: `${index * 0.08}s` }}
    >
      
      <div
        className={`bg-gradient-to-r ${getScoreBg(item.ATS_score)} border-b border-white/5 p-5 flex items-center justify-between cursor-pointer`}
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-xl">
            📄
          </div>
          <div>
            <p className="text-sm font-bold text-white truncate max-w-[200px] md:max-w-none">
              {item.fileName || "Resume"}
            </p>
            <p className="text-xs text-slate-500 mt-0.5">
              {new Date(item.uploadedAt).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </p>
            {item.studyRoadmap && (
              <span className="inline-block mt-1 text-xs text-purple-400">{item.studyRoadmap}</span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right">
            <div className={`text-2xl font-extrabold ${getScoreColor(item.ATS_score)}`}>
              {item.ATS_score}
            </div>
            <div className={`text-xs font-medium ${getScoreColor(item.ATS_score)}`}>
              {getScoreLabel(item.ATS_score)}
            </div>
          </div>
          <div className={`transition-transform duration-300 ${expanded ? "rotate-180" : ""} text-slate-500`}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M6 9l6 6 6-6"/>
            </svg>
          </div>
        </div>
      </div>

      
      {expanded && (
        <div className="p-5 space-y-5 animate-fadeInUp" style={{ opacity: 0 }}>

          
          <div>
            <div className="flex justify-between text-xs text-slate-500 mb-1.5">
              <span>ATS Score</span>
              <span>{item.ATS_score}/100</span>
            </div>
            <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-1000"
                style={{
                  width: `${item.ATS_score}%`,
                  background: item.ATS_score >= 75 ? "linear-gradient(90deg,#10b981,#06b6d4)" : item.ATS_score >= 50 ? "linear-gradient(90deg,#f59e0b,#f97316)" : "linear-gradient(90deg,#ef4444,#f97316)",
                }}
              />
            </div>
          </div>

          
          {item.detectedSkills?.length > 0 && (
            <div>
              <p className="text-xs text-slate-500 uppercase tracking-wider mb-2">Detected Skills</p>
              <div className="flex flex-wrap gap-1.5">
                {item.detectedSkills.slice(0, 10).map((s, i) => (
                  <span key={i} className="skill-badge detected">{s}</span>
                ))}
                {item.detectedSkills.length > 10 && (
                  <span className="skill-badge neutral">+{item.detectedSkills.length - 10} more</span>
                )}
              </div>
            </div>
          )}

          
          <div className="grid md:grid-cols-2 gap-4">
            {item.strengths?.length > 0 && (
              <div className="p-4 rounded-xl bg-green-500/5 border border-green-500/15">
                <p className="text-xs text-green-400 font-semibold uppercase tracking-wider mb-2">💪 Strengths</p>
                <ul className="space-y-1.5">
                  {item.strengths.slice(0, 3).map((s, i) => (
                    <li key={i} className="text-xs text-slate-300 flex items-start gap-1.5">
                      <span className="text-green-400 mt-0.5">✓</span>{s}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {item.missing_skills?.length > 0 && (
              <div className="p-4 rounded-xl bg-red-500/5 border border-red-500/15">
                <p className="text-xs text-red-400 font-semibold uppercase tracking-wider mb-2">⚠️ Missing Skills</p>
                <div className="flex flex-wrap gap-1">
                  {item.missing_skills.slice(0, 5).map((s, i) => (
                    <span key={i} className="skill-badge missing">{s}</span>
                  ))}
                </div>
              </div>
            )}
          </div>

          
          <div className="flex flex-wrap gap-3 pt-2 border-t border-white/5">
            {item.job_suggestions?.length > 0 && item.job_suggestions[0]?.platforms?.map((p, i) => (
              <a
                key={i}
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-purple-600/20 hover:bg-purple-600/35 border border-purple-500/25 rounded-lg transition-all"
              >
                Apply on {p.platform}
                <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3"/></svg>
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

const History = () => {
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) { navigate("/login"); return; }
    const fetchResumes = async () => {
      try {
        const res = await API.get("/resume/history");
        setResumes(res.data.resumes || []);
      } catch { } finally {
        setLoading(false);
      }
    };
    fetchResumes();
  }, [navigate]);

  const filtered = resumes.filter((r) => {
    if (filter === "high") return r.ATS_score >= 75;
    if (filter === "mid") return r.ATS_score >= 50 && r.ATS_score < 75;
    if (filter === "low") return r.ATS_score < 50;
    return true;
  });

  return (
    <div className="min-h-screen bg-[#050816] bg-grid text-white">
      <div className="fixed top-1/3 left-1/4 w-72 h-72 bg-purple-700/10 rounded-full blur-3xl pointer-events-none z-0" />

      <Navbar />

      <div className="relative z-10 max-w-4xl mx-auto px-6 pt-28 pb-20">

        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 animate-fadeInUp" style={{ opacity: 0 }}>
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-white">
              Resume <span className="gradient-text">History</span>
            </h1>
            <p className="text-slate-400 mt-1 text-sm">
              {resumes.length} resume{resumes.length !== 1 ? "s" : ""} analyzed — track your improvement over time
            </p>
          </div>
          <Link to="/upload" className="flex items-center gap-2 px-5 py-2.5 font-bold text-white rounded-xl btn-primary w-fit">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M12 5v14M5 12h14"/>
            </svg>
            New Analysis
          </Link>
        </div>

        
        {resumes.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6 animate-fadeInUp delay-100" style={{ opacity: 0 }}>
            {[
              { id: "all", label: "All Resumes" },
              { id: "high", label: "🏆 High Score (75+)" },
              { id: "mid", label: "📊 Mid Score (50-74)" },
              { id: "low", label: "🔧 Needs Work (<50)" },
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={`tab-pill ${filter === f.id ? "active" : ""}`}
              >
                {f.label}
              </button>
            ))}
          </div>
        )}

        {loading ? (
          <div className="flex items-center justify-center py-24">
            <div className="flex flex-col items-center gap-4">
              <div className="w-12 h-12 rounded-full border-2 border-purple-500 border-t-transparent animate-spin" />
              <p className="text-slate-400">Loading your history...</p>
            </div>
          </div>
        ) : resumes.length === 0 ? (
          <div className="glass-card p-16 text-center">
            <div className="text-6xl mb-4">📭</div>
            <h2 className="text-xl font-bold text-white mb-2">No Resume History Yet</h2>
            <p className="text-slate-400 mb-6 max-w-sm mx-auto text-sm">
              Upload your first resume to start tracking your ATS score and career growth.
            </p>
            <Link to="/upload" className="inline-flex items-center gap-2 px-8 py-3 font-bold text-white rounded-xl btn-primary">
              Upload Your First Resume
            </Link>
          </div>
        ) : filtered.length === 0 ? (
          <div className="glass-card p-12 text-center">
            <p className="text-slate-400">No resumes match this filter.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map((item, i) => (
              <HistoryCard key={item._id} item={item} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default History;
