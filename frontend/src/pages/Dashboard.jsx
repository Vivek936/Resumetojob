import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";
import Navbar from "../components/Navbar";

const StatCard = ({ icon, label, value, color, sub }) => (
  <div className="glass-card p-6">
    <div className="flex items-center justify-between mb-4">
      <span className="text-2xl">{icon}</span>
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${color}`}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
          <path d="M23 6l-9.5 9.5-5-5L1 18"/>
        </svg>
      </div>
    </div>
    <p className="text-slate-400 text-sm font-medium">{label}</p>
    <p className="text-3xl font-extrabold text-white mt-1">{value}</p>
    {sub && <p className="text-xs text-slate-500 mt-1">{sub}</p>}
  </div>
);

const getScoreColor = (score) => {
  if (score >= 75) return "text-green-400";
  if (score >= 50) return "text-yellow-400";
  return "text-red-400";
};

const getScoreBg = (score) => {
  if (score >= 75) return "bg-green-500/15 border-green-500/25";
  if (score >= 50) return "bg-yellow-500/15 border-yellow-500/25";
  return "bg-red-500/15 border-red-500/25";
};

const Dashboard = () => {
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) { navigate("/login"); return; }
    const stored = localStorage.getItem("user");
    if (stored) { try { setUser(JSON.parse(stored)); } catch {} }

    const fetchData = async () => {
      try {
        const res = await API.get("/resume/history");
        setResumes(res.data.resumes || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [navigate]);

  const total = resumes.length;
  const avgScore = total > 0 ? Math.round(resumes.reduce((a, c) => a + c.ATS_score, 0) / total) : 0;
  const bestScore = total > 0 ? Math.max(...resumes.map((r) => r.ATS_score)) : 0;
  const latestScore = resumes[0]?.ATS_score || 0;

  return (
    <div className="min-h-screen bg-[#050816] bg-grid text-white">
      <div className="fixed top-1/4 right-1/4 w-80 h-80 bg-purple-700/10 rounded-full blur-3xl pointer-events-none z-0" />
      <div className="fixed bottom-1/3 left-1/4 w-64 h-64 bg-cyan-700/8 rounded-full blur-3xl pointer-events-none z-0" />

      <Navbar />

      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-28 pb-20">

        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10 animate-fadeInUp" style={{ opacity: 0 }}>
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-white">
              Welcome back, <span className="gradient-text">{user?.name?.split(" ")[0] || "Developer"}</span> 👋
            </h1>
            <p className="text-slate-400 mt-2">Here's your resume analytics dashboard</p>
          </div>
          <Link
            to="/upload"
            className="flex items-center gap-2 px-6 py-3 font-bold text-white rounded-xl btn-primary w-fit"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>
            </svg>
            Upload New Resume
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10 animate-fadeInUp delay-100" style={{ opacity: 0 }}>
          <StatCard icon="📄" label="Total Uploads" value={total} color="bg-purple-600/40" sub="Resume versions analyzed" />
          <StatCard icon="📊" label="Average ATS Score" value={avgScore || "—"} color="bg-indigo-600/40" sub="Across all uploads" />
          <StatCard icon="🏆" label="Best Score" value={bestScore || "—"} color="bg-yellow-600/40" sub="Your highest ATS score" />
          <StatCard icon="🔥" label="Latest Score" value={latestScore || "—"} color="bg-cyan-600/40" sub="Most recent upload" />
        </div>

        {/* Score Progress Bar */}
        {avgScore > 0 && (
          <div className="glass-card p-6 mb-8 animate-fadeInUp delay-200" style={{ opacity: 0 }}>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-base font-bold text-white">Your ATS Performance</h3>
              <span className={`text-sm font-bold ${getScoreColor(avgScore)}`}>
                {avgScore >= 75 ? "Above Average 🏆" : avgScore >= 50 ? "Average — Room to grow 📊" : "Needs Improvement 🔧"}
              </span>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex-1 h-3 rounded-full bg-slate-800 overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-1000"
                  style={{
                    width: `${avgScore}%`,
                    background: avgScore >= 75 ? "linear-gradient(90deg, #10b981, #06b6d4)" : avgScore >= 50 ? "linear-gradient(90deg, #f59e0b, #f97316)" : "linear-gradient(90deg, #ef4444, #f97316)",
                  }}
                />
              </div>
              <span className="text-lg font-bold text-white">{avgScore}/100</span>
            </div>
            <div className="flex justify-between mt-2 text-xs text-slate-600">
              <span>0 — Undetectable</span>
              <span>50 — Average</span>
              <span>75+ — Strong</span>
              <span>100</span>
            </div>
          </div>
        )}

        {/* Recent Activity */}
        <div className="glass-card p-6 animate-fadeInUp delay-300" style={{ opacity: 0 }}>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <span>🕒</span> Recent Activity
            </h2>
            {total > 0 && (
              <Link to="/history" className="text-sm text-purple-400 hover:text-purple-300 transition-colors flex items-center gap-1">
                View all
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </Link>
            )}
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-16">
              <div className="flex flex-col items-center gap-4">
                <div className="w-10 h-10 rounded-full border-2 border-purple-500 border-t-transparent animate-spin" />
                <p className="text-slate-400 text-sm">Loading your data...</p>
              </div>
            </div>
          ) : resumes.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 gap-4">
              <div className="text-6xl">📭</div>
              <h3 className="text-white font-semibold">No resumes yet</h3>
              <p className="text-slate-400 text-sm text-center max-w-sm">
                Upload your first resume to see your ATS score, matched jobs, and personalized learning path.
              </p>
              <Link to="/upload" className="mt-2 px-6 py-3 font-bold text-white rounded-xl btn-primary">
                Upload Your First Resume
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {resumes.slice(0, 8).map((item, i) => (
                <div
                  key={item._id}
                  className="flex items-center justify-between p-4 rounded-xl bg-white/3 border border-white/5 hover:bg-white/5 hover:border-purple-500/20 transition-all duration-200 group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-purple-500/15 border border-purple-500/20 flex items-center justify-center text-lg">
                      📄
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-200 group-hover:text-white transition-colors truncate max-w-[200px]">
                        {item.fileName || "Resume"}
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {new Date(item.uploadedAt).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    {item.detectedSkills?.length > 0 && (
                      <span className="hidden md:block text-xs text-slate-500">
                        {item.detectedSkills.length} skills
                      </span>
                    )}
                    <div className={`px-3 py-1.5 rounded-lg border text-sm font-bold ${getScoreBg(item.ATS_score)} ${getScoreColor(item.ATS_score)}`}>
                      {item.ATS_score}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-4 mt-8 animate-fadeInUp delay-400" style={{ opacity: 0 }}>
          {[
            { icon: "📤", title: "Upload Resume", desc: "Analyze a new version", to: "/upload", cta: "Upload Now" },
            { icon: "📋", title: "View History", desc: "See all past analyses", to: "/history", cta: "View All" },
            { icon: "💼", title: "Browse Jobs", desc: "Find openings on LinkedIn", href: "https://www.linkedin.com/jobs/", cta: "Browse Jobs" },
          ].map((card) => (
            <div key={card.title} className="glass-card p-6 flex flex-col">
              <span className="text-3xl mb-3">{card.icon}</span>
              <h3 className="text-base font-bold text-white mb-1">{card.title}</h3>
              <p className="text-slate-400 text-sm mb-4 flex-1">{card.desc}</p>
              {card.to ? (
                <Link to={card.to} className="text-sm font-semibold text-purple-400 hover:text-purple-300 flex items-center gap-1 transition-colors">
                  {card.cta} →
                </Link>
              ) : (
                <a href={card.href} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-purple-400 hover:text-purple-300 flex items-center gap-1 transition-colors">
                  {card.cta} →
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
