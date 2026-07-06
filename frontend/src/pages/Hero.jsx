import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const LogoCard = ({ src, alt }) => (
  <div
    style={{
      flexShrink: 0,
      width: '160px',
      height: '84px',
      padding: '12px 16px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'rgba(255,255,255,0.07)',
      border: '1px solid rgba(255,255,255,0.10)',
      borderRadius: '14px',
      backdropFilter: 'blur(6px)',
      cursor: 'default',
      transition: 'background 0.25s, transform 0.25s',
    }}
    onMouseEnter={e => {
      e.currentTarget.style.background = 'rgba(255,255,255,0.13)';
      e.currentTarget.style.transform = 'scale(1.06)';
    }}
    onMouseLeave={e => {
      e.currentTarget.style.background = 'rgba(255,255,255,0.07)';
      e.currentTarget.style.transform = 'scale(1)';
    }}
  >
    
    <div style={{
      width: '118px',
      height: '48px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}>
      {src ? (
        <img
          src={src}
          alt={alt}
          style={{
            width: '118px',
            height: '48px',
            objectFit: 'contain',
            display: 'block',
          }}
          onError={e => { e.target.style.display = 'none'; }}
        />
      ) : (
        <span style={{
          fontSize: '11px', fontWeight: 700,
          color: '#94a3b8', textAlign: 'center',
          lineHeight: 1.3,
        }}>
          {alt}
        </span>
      )}
    </div>
  </div>
);

const useTypewriter = (words, speed = 100) => {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [text, setText] = useState("");

  useEffect(() => {
    if (subIndex === words[index].length + 1 && !deleting) {
      setTimeout(() => setDeleting(true), 1500);
      return;
    }
    if (subIndex === 0 && deleting) {
      setDeleting(false);
      setIndex((i) => (i + 1) % words.length);
      return;
    }
    const timeout = setTimeout(() => {
      setText(words[index].substring(0, subIndex));
      setSubIndex((s) => s + (deleting ? -1 : 1));
    }, deleting ? 50 : speed);
    return () => clearTimeout(timeout);
  }, [subIndex, index, deleting, words, speed]);

  return text;
};

const Counter = ({ end, suffix, label }) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let start = 0;
    const step = end / 60;
    const timer = setInterval(() => {
      start += step;
      if (start >= end) { setCount(end); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 25);
    return () => clearInterval(timer);
  }, [end]);
  return (
    <div className="text-center">
      <div className="text-3xl font-extrabold text-white">{count.toLocaleString()}{suffix}</div>
      <div className="text-sm text-slate-400 mt-1">{label}</div>
    </div>
  );
};

const Hero = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const typedText = useTypewriter(["Job-Winning", "ATS-Optimized", "Interview-Ready", "Recruiter-Loved"]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: "Home", to: "/" },
    { label: "Dashboard", to: "/dashboard" },
    { label: "Upload Resume", to: "/upload" },
    { label: "History", to: "/history" },
  ];

  const features = [
    { icon: "🎯", title: "Real ATS Score", desc: "Powered by Google Gemini AI — get your exact ATS score with a breakdown across 6 categories." },
    { icon: "💼", title: "Job Matches", desc: "Matched roles with direct apply links on LinkedIn, Naukri, Internshala, PMIY, Glassdoor & more." },
    { icon: "📚", title: "Course Roadmap", desc: "Missing skills? Get hand-picked courses from Udemy, Coursera, YouTube, freeCodeCamp." },
    { icon: "🗺️", title: "Study Roadmap", desc: "Structured 10-topic learning path — Frontend, Backend, DevOps, or Data Science." },
    { icon: "📊", title: "Score History", desc: "Track improvement over time. Upload multiple resume versions and compare your ATS growth." },
    { icon: "🔒", title: "Secure & Private", desc: "JWT-authenticated. Your resume data is private — only you can see your analysis." },
  ];

  return (
    <div
      className="min-h-screen text-white overflow-x-hidden relative"
      style={{
        backgroundImage: `url('https://i.ibb.co/xtrQQVWP/gradient-network-connection-background-23-2148879890.avif')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
      }}
    >
      
      <div className="fixed inset-0 bg-[#070d1f]/88 pointer-events-none z-0" />

      
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-[#0f172a]/95 backdrop-blur-md shadow-lg shadow-black/20 border-b border-white/5" : "bg-transparent"}`}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

          
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-blue-600 flex items-center justify-center shadow-lg shadow-violet-500/30">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6z" />
                <polyline points="14,2 14,8 20,8" />
                <line x1="8" y1="13" x2="16" y2="13" />
                <line x1="8" y1="17" x2="16" y2="17" />
              </svg>
            </div>
            <span className="text-lg font-bold">
              <span className="text-violet-400">Resume</span>
              <span className="text-white">AI</span>
            </span>
          </Link>

          
          <ul className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="px-4 py-2 text-sm font-semibold text-slate-300 rounded-lg transition-all duration-200 relative group"
                >
                  <span className="relative z-10 group-hover:bg-gradient-to-r group-hover:from-cyan-400 group-hover:via-violet-400 group-hover:to-pink-400 group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">
                    {link.label}
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          
          <div className="hidden md:flex items-center gap-3">
            <Link to="/login" className="px-4 py-2 text-sm font-semibold bg-gradient-to-r from-slate-300 to-slate-400 bg-clip-text text-transparent hover:from-violet-300 hover:to-pink-300 transition-all duration-300">
              Log In
            </Link>
            <Link
              to="/register"
              className="px-5 py-2 text-sm font-bold text-white rounded-lg shadow-lg shadow-violet-500/20 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-violet-500/40"
              style={{ background: 'linear-gradient(135deg, #7c3aed, #a855f7, #ec4899)' }}
            >
              Get Started Free
            </Link>
          </div>

          
          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden p-2 text-slate-400">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {menuOpen ? <><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></> : <><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="18" x2="21" y2="18" /></>}
            </svg>
          </button>
        </div>

        
        {menuOpen && (
          <div className="md:hidden bg-[#0f172a]/98 border-t border-white/5 px-6 py-4 space-y-1">
            {navLinks.map((link) => (
              <Link key={link.to} to={link.to} onClick={() => setMenuOpen(false)}
                className="block px-4 py-3 text-sm text-slate-300 hover:text-white hover:bg-white/5 rounded-lg transition-all">
                {link.label}
              </Link>
            ))}
            <div className="flex gap-3 pt-3 border-t border-white/5 mt-2">
              <Link to="/login" onClick={() => setMenuOpen(false)} className="flex-1 text-center py-2.5 text-sm border border-slate-600 rounded-lg text-slate-300">Log In</Link>
              <Link to="/register" onClick={() => setMenuOpen(false)} className="flex-1 text-center py-2.5 text-sm font-bold bg-violet-600 rounded-lg text-white">Register</Link>
            </div>
          </div>
        )}
      </nav>

      
      <section className="relative z-10 min-h-screen flex items-center pt-20">
        
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-violet-900/10 to-transparent pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-600/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-6 w-full grid md:grid-cols-2 gap-12 items-center py-16">

          
          <div>
            
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-violet-500/15 border border-violet-500/30 text-violet-300 text-xs font-semibold mb-6 uppercase tracking-wider">
              <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
              Powered by AI
            </div>

            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-[1.1] mb-6">
              Make Your Resume{" "}
              <br />
              <span
                className="animate-pulse-slow"
                style={{
                  background: 'linear-gradient(90deg, #22d3ee, #a855f7, #ec4899)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                {typedText}
                <span style={{ WebkitTextFillColor: '#a78bfa' }}>|</span>
              </span>
            </h1>

            <p className="text-slate-400 text-base md:text-lg leading-relaxed mb-8 max-w-lg">
              Upload your PDF resume and get an instant AI-powered ATS score, personalized improvement tips,
              matched job openings on <strong className="text-slate-300">LinkedIn, Naukri, PMIY & Internshala</strong>, plus
              curated courses for your skill gaps.
            </p>

            
            <div className="flex flex-wrap gap-4 mb-10">
              
              <Link
                to="/upload"
                className="flex items-center gap-2 px-7 py-3.5 text-white font-bold rounded-xl transition-all duration-200 shadow-xl hover:shadow-pink-500/30 hover:-translate-y-0.5"
                style={{ background: 'linear-gradient(135deg, #06b6d4, #7c3aed, #ec4899)' }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12" />
                </svg>
                Analyze My Resume
              </Link>
              
              <Link
                to="/register"
                className="flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold border border-slate-600 hover:border-pink-500/50 transition-all duration-200 group"
              >
                <span
                  className="group-hover:bg-gradient-to-r group-hover:from-cyan-400 group-hover:via-violet-400 group-hover:to-pink-400 group-hover:bg-clip-text group-hover:text-transparent text-slate-300 transition-all duration-300"
                >
                  Create Free Account
                </span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-slate-400 group-hover:text-pink-400 transition-colors duration-300">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
            </div>

            
            <div className="flex flex-wrap items-center gap-5 text-sm text-slate-500">
              <span className="flex items-center gap-1.5">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22,4 12,14.01 9,11.01" /></svg>
                No credit card required
              </span>
              <span className="flex items-center gap-1.5">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22,4 12,14.01 9,11.01" /></svg>
                PDF only, 100% private
              </span>
              <span className="flex items-center gap-1.5">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22,4 12,14.01 9,11.01" /></svg>
                Results in &lt;10 seconds
              </span>
            </div>
          </div>

          
          <div className="flex justify-center items-center relative">
            
            <div className="absolute w-64 h-64 bg-violet-600/20 rounded-full blur-3xl" />

            
            <div className="w-[250px] h-[400px] relative z-10">
              <img
                src="https://i.ibb.co/G3HjfBMd/centre.jpg"
                alt="Resume AI Illustration"
                className="w-[300px] h-[350px] md:w-[360px] md:h-[360px] object-contain rounded-2xl shadow-2xl shadow-violet-900/30"
                onError={(e) => {
                  e.target.style.display = "none";
                  e.target.nextSibling.style.display = "flex";
                }}
              />
              
              <div className="hidden w-[300px] h-[300px] md:w-[360px] md:h-[360px] rounded-2xl bg-gradient-to-br from-violet-900/40 to-blue-900/40 border border-violet-500/20 items-center justify-center">
                <div className="text-center">
                  <div className="text-7xl mb-4">📄</div>
                  <p className="text-slate-400 text-sm">AI Resume Analyzer</p>
                </div>
              </div>

              
              <div className="absolute -bottom-2 -left-6 bg-[#1e293b] border border-slate-700 rounded-xl px-2 py-2 shadow-xl">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-lg bg-green-500/15 flex items-center justify-center">
                    <span className="text-green-400 text-lg font-bold">91</span>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 leading-none">ATS Score</p>
                    <p className="text-sm font-bold text-white mt-0.5">Strong Resume 💪</p>
                  </div>
                </div>
              </div>

              
              <div className="absolute -top-10 -right-12 bg-[#1e293b] border border-slate-700 rounded-xl px-3 py-2 shadow-xl">
                <div className="flex items-center gap-2">
                  <span className="text-xl">💼</span>
                  <div>
                    <p className="text-xs text-slate-400 leading-none">Jobs Matched</p>
                    <p className="text-sm font-bold text-violet-300 mt-0.5">6 Roles Found</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      
      <section className="relative z-10 border-y border-white/8 py-10" style={{ background: 'rgba(7,13,31,0.80)', backdropFilter: 'blur(12px)' }}>
        <div className="max-w-4xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-white/5">
          <Counter end={12000} suffix="+" label="Resumes Analyzed" />
          <Counter end={94} suffix="%" label="Got Interviews" />
          <Counter end={50} suffix="+" label="Skill Categories" />
          <Counter end={7} suffix="" label="Job Platforms Linked" />
        </div>
      </section>

      
      <section className="relative z-10 py-10 px-6" style={{ background: 'rgba(10,16,40,0.70)' }}>
        <div className="max-w-5xl mx-auto">
          <p className="text-center text-xs text-slate-500 uppercase tracking-widest mb-6 font-semibold">
            We find jobs for you on
          </p>
          <div className="flex flex-wrap justify-center items-center gap-4 md:gap-8">
            {[
              { name: "LinkedIn", color: "text-blue-400", bg: "bg-blue-500/10 border-blue-500/20" },
              { name: "Naukri", color: "text-orange-400", bg: "bg-orange-500/10 border-orange-500/20" },
              { name: "Internshala", color: "text-cyan-400", bg: "bg-cyan-500/10 border-cyan-500/20" },
              { name: "PMIY", color: "text-green-400", bg: "bg-green-500/10 border-green-500/20" },
              { name: "Indeed", color: "text-blue-300", bg: "bg-blue-400/10 border-blue-400/20" },
              { name: "Glassdoor", color: "text-emerald-400", bg: "bg-emerald-500/10 border-emerald-500/20" },
              { name: "Unstop", color: "text-violet-400", bg: "bg-violet-500/10 border-violet-500/20" },
              { name: "Hirist", color: "text-pink-400", bg: "bg-pink-500/10 border-pink-500/20" },
            ].map((p) => (
              <div key={p.name} className={`px-4 py-2 rounded-lg border ${p.bg} ${p.color} text-sm font-bold tracking-wide`}>
                {p.name}
              </div>
            ))}
          </div>
        </div>
      </section>

      
      <section className="relative z-10 py-24 px-6" style={{ background: 'rgba(7,13,31,0.82)', backdropFilter: 'blur(10px)' }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Everything you need to <span className="text-violet-400">get hired faster</span>
            </h2>
            <p className="text-slate-400 max-w-lg mx-auto">
              Our Gemini-powered engine analyzes your resume and builds your complete career growth roadmap.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f, i) => (
              <div key={i} className="group p-6 rounded-xl bg-[#1a2744]/60 border border-white/5 hover:border-violet-500/30 hover:bg-[#1a2744] transition-all duration-300">
                <div className="w-11 h-11 rounded-lg bg-violet-500/15 flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {f.icon}
                </div>
                <h3 className="text-base font-bold text-white mb-2">{f.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      
      <section className="relative z-10 py-24 px-6" style={{ background: 'rgba(9,14,32,0.78)', backdropFilter: 'blur(8px)' }}>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">How it works</h2>
            <p className="text-slate-400">From resume to job offer in 3 steps</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 relative">
            
            <div className="hidden md:block absolute top-8 left-1/3 right-1/3 h-px bg-gradient-to-r from-violet-600/30 via-violet-400/60 to-violet-600/30" />
            {[
              { n: "1", icon: "📤", title: "Upload Your Resume", desc: "Drag & drop your PDF. Our parser extracts all text instantly — no OCR errors." },
              { n: "2", icon: "🤖", title: "Gemini AI Analyzes", desc: "Google Gemini reads your resume deeply — scores it on 6 categories and identifies gaps." },
              { n: "3", icon: "🚀", title: "Take Action", desc: "Apply to matched jobs on Naukri, LinkedIn, PMIY. Start courses. Follow your roadmap." },
            ].map((s) => (
              <div key={s.n} className="text-center relative">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-600/20 to-blue-600/20 border border-violet-500/30 flex items-center justify-center text-3xl mx-auto mb-4 shadow-lg shadow-violet-500/10">
                  {s.icon}
                </div>
                <div className="absolute top-2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <span className="w-6 h-6 bg-violet-600 rounded-full flex items-center justify-center text-xs font-bold text-white shadow-md shadow-violet-500/30">
                    {s.n}
                  </span>
                </div>
                <h3 className="text-base font-bold text-white mb-2">{s.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      
      <section className="relative z-10 py-12 border-y border-white/8" style={{ background: 'rgba(7,13,31,0.75)', backdropFilter: 'blur(8px)' }}>
        <p className="text-center text-xs text-slate-400 uppercase tracking-[0.2em] mb-8 font-semibold px-6">
          Our users have been hired at
        </p>

        <style>{`
          @keyframes slideLogos {
            from { transform: translateX(0); }
            to   { transform: translateX(-50%); }
          }
          .logo-belt {
            display: flex;
            flex-direction: row;
            align-items: center;
            gap: 18px;
            width: max-content;
            animation: slideLogos 30s linear infinite;
          }
          .logo-belt:hover { animation-play-state: paused; }
        `}</style>

        <div style={{
          overflow: 'hidden',
          maskImage: 'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
        }}>
          <div className="logo-belt object-contain h-32">

            <LogoCard src="https://i.ibb.co/KzGpchYS/Gemini.jpg" alt="Google" />
            <LogoCard src="https://i.ibb.co/zH4HLdH6/microsoft.jpg" alt="Microsoft" />
            <LogoCard src="https://i.ibb.co/VcZfKq9c/Sony.jpg" alt="Amazon" />
            <LogoCard src="https://i.ibb.co/DHLLwgQL/Meta-logo.jpg" alt="Meta" />
            <LogoCard src="https://i.ibb.co/Cs2G81Kh/disney.jpg" alt="Flipkart" />
            <LogoCard src="https://i.ibb.co/1GV16rnj/Swiggy.jpg" alt="Swiggy" />
            <LogoCard src="https://i.ibb.co/5XrGKTMR/Razorpay-s.jpg" alt="Razorpay" />
            <LogoCard src="https://i.ibb.co/bMDDFG1s/Paramount.jpg" alt="Zomato" />
            <LogoCard src="https://i.ibb.co/VYswGdZ8/samsung.jpg" alt="TCS" />
            <LogoCard src="https://i.ibb.co/sd09J37T/Vivo-Brand-Logo.jpg" alt="Infosys" />
            <LogoCard src="https://i.ibb.co/ycsQpMyp/lenovo.jpg" alt="Wipro" />
            <LogoCard src="https://i.ibb.co/C38JXD52/oppo.jpg" alt="Deloitte" />
            <LogoCard src="https://i.ibb.co/KcmNKKHk/Qmax.jpg" alt="PhonePe" />
            <LogoCard src="https://i.ibb.co/V0bLLZyg/download.jpg" alt="BYJU'S" />

            
            <LogoCard src="https://i.ibb.co/KzGpchYS/Gemini.jpg" alt="Google" />
            <LogoCard src="https://i.ibb.co/zH4HLdH6/microsoft.jpg" alt="Microsoft" />
            <LogoCard src="https://i.ibb.co/VcZfKq9c/Sony.jpg" alt="Amazon" />
            <LogoCard src="https://i.ibb.co/DHLLwgQL/Meta-logo.jpg" alt="Meta" />
            <LogoCard src="https://i.ibb.co/Cs2G81Kh/disney.jpg" alt="Flipkart" />
            <LogoCard src="https://i.ibb.co/1GV16rnj/Swiggy.jpg" alt="Swiggy" />
            <LogoCard src="https://i.ibb.co/5XrGKTMR/Razorpay-s.jpg" alt="Razorpay" />
            <LogoCard src="https://i.ibb.co/bMDDFG1s/Paramount.jpg" alt="Zomato" />
            <LogoCard src="https://i.ibb.co/VYswGdZ8/samsung.jpg" alt="TCS" />
            <LogoCard src="https://i.ibb.co/sd09J37T/Vivo-Brand-Logo.jpg" alt="Infosys" />
            <LogoCard src="https://i.ibb.co/ycsQpMyp/lenovo.jpg" alt="Wipro" />
            <LogoCard src="https://i.ibb.co/C38JXD52/oppo.jpg" alt="Deloitte" />
            <LogoCard src="https://i.ibb.co/KcmNKKHk/Qmax.jpg" alt="PhonePe" />
            <LogoCard src="https://i.ibb.co/V0bLLZyg/download.jpg" alt="BYJU'S" />

          </div>
        </div>
      </section>

      
      <section className="relative z-10 py-24 px-6" style={{ background: 'rgba(7,13,31,0.85)', backdropFilter: 'blur(12px)' }}>
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to land your dream job?
          </h2>
          <p className="text-slate-400 mb-8">
            Join thousands of developers who optimized their ATS score and got hired at top companies.
          </p>
          <Link
            to="/register"
            className="inline-flex items-center gap-2 px-10 py-4 text-white font-bold rounded-xl transition-all duration-200 shadow-xl hover:shadow-pink-500/30 hover:-translate-y-0.5 text-base"
            style={{ background: 'linear-gradient(135deg, #06b6d4, #7c3aed, #ec4899)' }}
          >
            Start for Free — No Credit Card Needed
          </Link>
          <p className="text-slate-600 text-sm mt-4">Takes less than 2 minutes to set up</p>
        </div>
      </section>

      
      <footer className="relative z-10 border-t border-white/8 py-8 px-6" style={{ background: 'rgba(5,10,25,0.92)' }}>
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-violet-600 flex items-center justify-center">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6z" />
              </svg>
            </div>
            <span className="text-slate-400 text-sm">© 2026 <strong className="text-white">ResumeAI</strong> — All rights reserved. created by Vivek-Kumar</span>
          </div>
          <div className="flex gap-6 text-sm text-slate-500">
            <span><strong className="text-red-600">#Note:-</strong> Demo only. Logos & stats are for showcase purposes.</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Hero;
