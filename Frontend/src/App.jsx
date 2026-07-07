import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence, useInView, useScroll, useTransform } from 'framer-motion';
import {
  Brain, Upload, Target, BookOpen, ChevronRight, CheckCircle2,
  ArrowRight, Sparkles, Zap, Shield, Map, Code2, Search,
  Github, Linkedin, Mail, Globe, X, FileText, Cpu,
  BarChart3, Layers, TrendingUp, Award, Clock, Star,
  ChevronDown, Menu, Rocket, Users, Briefcase, GraduationCap,
} from 'lucide-react';

/* ─────────────────────────── CONSTANTS ─────────────────────────── */

const POPULAR_ROLES = [
  'AI Engineer', 'Software Engineer', 'Machine Learning Engineer',
  'Full Stack Developer', 'Cybersecurity Engineer', 'Cloud Engineer',
  'Product Manager', 'Data Scientist',
];

const FEATURE_CARDS = [
  {
    icon: Brain,
    title: 'Smart Resume Analysis',
    desc: 'AI parses every line of your resume — skills, experience, certifications — with semantic understanding beyond keyword matching.',
    color: 'from-green-500/20 to-emerald-500/5',
  },
  {
    icon: Target,
    title: 'Career Role Prediction',
    desc: 'Discovers the top 3–5 careers most aligned with your skills using vector similarity and job market data.',
    color: 'from-green-500/15 to-teal-500/5',
  },
  {
    icon: BarChart3,
    title: 'Gap Analysis',
    desc: 'Precisely measures how close you are to your dream role with skill-by-skill breakdowns and readiness scores.',
    color: 'from-emerald-500/20 to-green-500/5',
  },
  {
    icon: Map,
    title: 'Personalized Roadmap',
    desc: 'Creates a structured, semester-wise learning roadmap to bridge missing skills with curated resources.',
    color: 'from-green-400/15 to-emerald-500/5',
  },
  {
    icon: Code2,
    title: 'Project Recommendations',
    desc: 'Suggests real-world projects tailored to your target role to build a portfolio that hiring managers notice.',
    color: 'from-teal-500/20 to-green-500/5',
  },
  {
    icon: BookOpen,
    title: 'Learning Resources',
    desc: 'Curates the exact courses, certifications, and documentation paths to accelerate your skill acquisition.',
    color: 'from-green-600/20 to-emerald-400/5',
  },
];

const DEMO_ROLES = [
  { title: 'AI Engineer', score: 92, icon: Brain },
  { title: 'Software Engineer', score: 88, icon: Code2 },
  { title: 'Data Analyst', score: 84, icon: BarChart3 },
  { title: 'Backend Developer', score: 81, icon: Layers },
  { title: 'Cloud Engineer', score: 77, icon: Shield },
];

const DEMO_GAP = {
  role: 'AI Engineer',
  matchScore: 72,
  gapPercent: 28,
  covered: ['Python', 'Machine Learning', 'Data Analysis', 'SQL', 'Statistics', 'Pandas'],
  missing: ['PyTorch', 'MLOps', 'LLM Fine-tuning', 'Vector DBs', 'Model Deployment', 'CUDA'],
  strengths: ['Strong analytical foundation', 'Good ML theory knowledge', 'Data pipeline experience'],
  weaknesses: ['Limited production ML experience', 'No cloud ML deployment', 'Missing deep learning frameworks'],
};

const ROADMAP_STEPS = [
  {
    semester: 'Month 1–2',
    title: 'Foundation & Core ML',
    color: '#22C55E',
    items: ['Master PyTorch fundamentals', 'Deep Learning specialization (Coursera)', 'Build CNN image classifier project'],
    cert: 'TensorFlow Developer Certificate',
    type: 'foundation',
  },
  {
    semester: 'Month 3–4',
    title: 'LLMs & Transformers',
    color: '#16A34A',
    items: ['Hugging Face Transformers library', 'Fine-tune open-source LLMs', 'Build a RAG chatbot project'],
    cert: 'Hugging Face NLP Course',
    type: 'intermediate',
  },
  {
    semester: 'Month 5–6',
    title: 'MLOps & Deployment',
    color: '#15803D',
    items: ['Docker + Kubernetes for ML', 'MLflow experiment tracking', 'Deploy model on AWS SageMaker'],
    cert: 'AWS Machine Learning Specialty',
    type: 'advanced',
  },
  {
    semester: 'Month 7–8',
    title: 'Interview & Portfolio',
    color: '#166534',
    items: ['LeetCode ML system design', 'Open-source contributions', 'Technical blog writing'],
    cert: 'Portfolio Review Ready',
    type: 'final',
  },
];

/* ─────────────────────────── UTILITY COMPONENTS ─────────────────────────── */

function ProgressRing({ pct, size = 120, strokeWidth = 8 }) {
  const radius = (size - strokeWidth) / 2;
  const circ = 2 * Math.PI * radius;
  const offset = circ * (1 - Math.max(0, Math.min(100, pct)) / 100);

  return (
    <svg width={size} height={size} className="drop-shadow-[0_0_12px_rgba(34,197,94,0.4)]">
      <circle cx={size / 2} cy={size / 2} r={radius}
        stroke="rgba(34,197,94,0.1)" strokeWidth={strokeWidth} fill="none" />
      <motion.circle
        cx={size / 2} cy={size / 2} r={radius}
        stroke="url(#greenGrad)" strokeWidth={strokeWidth} fill="none"
        strokeLinecap="round"
        initial={{ strokeDashoffset: circ }}
        animate={{ strokeDashoffset: offset }}
        transition={{ duration: 1.6, ease: 'easeOut', delay: 0.3 }}
        style={{ strokeDasharray: circ }}
        className="progress-ring-circle"
      />
      <defs>
        <linearGradient id="greenGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#22C55E" />
          <stop offset="100%" stopColor="#86EFAC" />
        </linearGradient>
      </defs>
      <text x="50%" y="50%" dominantBaseline="middle" textAnchor="middle"
        fill="#22C55E" fontSize={size * 0.22} fontWeight="700" fontFamily="Inter">
        {pct}%
      </text>
      <text x="50%" y="50%" dominantBaseline="middle" textAnchor="middle"
        fill="rgba(240,253,244,0.4)" fontSize={size * 0.1} fontFamily="Inter"
        dy={size * 0.16}>
        match
      </text>
    </svg>
  );
}

function InViewWrapper({ children, delay = 0, className = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  return (
    <motion.div ref={ref} className={className}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}

/* ─────────────────────────── NAVBAR ─────────────────────────── */

function Navbar({ activeSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#hero', id: 'hero' },
    { label: 'Resume Analyzer', href: '#analyzer', id: 'analyzer' },
    { label: 'Developer', href: '#developer', id: 'developer' },
  ];

  const scrollTo = (href) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'glass-card border-b border-[rgba(34,197,94,0.12)] py-3'
          : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between">
        {/* Logo */}
        <motion.div whileHover={{ scale: 1.02 }}
          className="flex items-center gap-3 cursor-pointer"
          onClick={() => scrollTo('#hero')}>
          <div className="relative">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center shadow-[0_0_20px_rgba(34,197,94,0.4)]">
              <Brain className="w-5 h-5 text-white" />
            </div>
            <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-green-400 shadow-[0_0_8px_#22C55E] node-pulse" />
          </div>
          <span className="font-bold text-lg tracking-tight">
            <span className="text-white">RoadMap</span>
            <span className="gradient-text"> AI</span>
          </span>
        </motion.div>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button key={link.id} onClick={() => scrollTo(link.href)}
                className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  isActive ? 'text-green-400' : 'text-green-100/60 hover:text-green-100'
                }`}>
                {isActive && (
                  <motion.span layoutId="nav-active"
                    className="absolute inset-0 rounded-lg bg-green-500/10 border border-[rgba(34,197,94,0.2)]"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }} />
                )}
                <span className="relative z-10">{link.label}</span>
                {isActive && <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 nav-dot" />}
              </button>
            );
          })}
        </nav>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <motion.button
            whileHover={{ scale: 1.04, boxShadow: '0 0 30px rgba(34,197,94,0.4)' }}
            whileTap={{ scale: 0.97 }}
            onClick={() => scrollTo('#analyzer')}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 text-[#08120C] text-sm font-semibold transition-all duration-200 shadow-[0_0_20px_rgba(34,197,94,0.25)]">
            Analyze My Resume
          </motion.button>
        </div>

        {/* Mobile menu button */}
        <button className="md:hidden text-green-400" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass-card border-t border-[rgba(34,197,94,0.1)] px-6 py-4 space-y-1">
            {navLinks.map((link) => (
              <button key={link.id} onClick={() => scrollTo(link.href)}
                className={`w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  activeSection === link.id
                    ? 'text-green-400 bg-green-500/10' : 'text-green-100/60 hover:text-green-100'
                }`}>
                {link.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

/* ─────────────────────────── HERO ILLUSTRATION ─────────────────────────── */

function HeroIllustration() {
  const steps = [
    { label: 'Resume', icon: FileText, delay: 0 },
    { label: 'AI Analysis', icon: Brain, delay: 0.2 },
    { label: 'Career Match', icon: Target, delay: 0.4 },
    { label: 'Roadmap', icon: Map, delay: 0.6 },
  ];

  return (
    <div className="relative flex flex-col items-center gap-2 select-none">
      {/* Glow orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-green-500/10 blur-[80px] pointer-events-none" />

      {steps.map((step, i) => {
        const Icon = step.icon;
        return (
          <React.Fragment key={step.label}>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: step.delay + 0.8, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="float-anim"
              style={{ animationDelay: `${i * 0.5}s` }}>
              <div className="glass-card border border-[rgba(34,197,94,0.2)] rounded-2xl px-7 py-4 flex items-center gap-4 min-w-[220px] glow-green-sm">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500/20 to-emerald-500/10 border border-green-500/20 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-green-400" />
                </div>
                <span className="text-sm font-semibold text-green-50">{step.label}</span>
                {i === 0 && (
                  <span className="ml-auto text-[10px] font-medium px-2 py-0.5 rounded-full bg-green-500/15 text-green-400 border border-green-500/20">
                    PDF
                  </span>
                )}
                {i === 2 && (
                  <span className="ml-auto text-[10px] font-bold text-green-400">92%</span>
                )}
              </div>
            </motion.div>

            {i < steps.length - 1 && (
              <motion.div
                initial={{ opacity: 0, scaleY: 0 }}
                animate={{ opacity: 1, scaleY: 1 }}
                transition={{ delay: step.delay + 1.1, duration: 0.4 }}
                className="flex flex-col items-center gap-1 origin-top">
                <div className="w-px h-6 bg-gradient-to-b from-green-500/60 to-green-500/10" />
                <div className="w-1.5 h-1.5 rounded-full bg-green-400 shadow-[0_0_8px_#22C55E]" />
                <div className="w-px h-6 bg-gradient-to-b from-green-500/10 to-transparent" />
              </motion.div>
            )}
          </React.Fragment>
        );
      })}

      {/* Scan line effect */}
      <motion.div
        className="absolute inset-0 overflow-hidden rounded-3xl pointer-events-none"
        style={{ opacity: 0.3 }}>
        <div className="scan-line absolute inset-x-0 h-8 bg-gradient-to-b from-transparent via-green-400/10 to-transparent" />
      </motion.div>
    </div>
  );
}

/* ─────────────────────────── HERO SECTION ─────────────────────────── */

function HeroSection() {
  const scrollTo = (href) => document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-24 pb-16">
      {/* Background blobs */}
      <div className="blob blob-1 w-[600px] h-[600px] bg-green-500 top-[-10%] left-[-15%]" />
      <div className="blob blob-2 w-[500px] h-[500px] bg-emerald-600 bottom-0 right-[-10%]" />
      <div className="blob blob-3 w-[400px] h-[400px] bg-green-400 top-[40%] left-[40%]" />

      {/* Grid overlay */}
      <div className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(34,197,94,0.03) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(34,197,94,0.03) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }} />

      <div className="relative max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left copy */}
          <div className="space-y-8">
            {/* Badge */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.6 }}>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[rgba(34,197,94,0.25)] bg-green-500/[0.06] text-green-400 text-xs font-semibold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                AI-Powered Career Intelligence
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 pulse-glow" />
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.05]">
              <span className="text-white">Find the Career</span>
              <br />
              <span className="text-white">You're Actually</span>
              <br />
              <span className="gradient-text text-glow">Meant For.</span>
            </motion.h1>

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.7 }}
              className="text-lg text-green-100/60 leading-relaxed max-w-xl">
              Upload your resume, discover the roles you're naturally suited for, compare yourself
              with your dream career, and receive a personalized AI-powered roadmap.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="flex flex-wrap gap-4">
              <motion.button
                whileHover={{ scale: 1.04, boxShadow: '0 0 40px rgba(34,197,94,0.45)' }}
                whileTap={{ scale: 0.97 }}
                onClick={() => scrollTo('#analyzer')}
                className="group flex items-center gap-2.5 px-7 py-4 rounded-2xl bg-gradient-to-r from-green-500 to-emerald-500 text-[#08120C] font-bold text-base transition-all duration-200 shadow-[0_0_25px_rgba(34,197,94,0.3)]">
                <Rocket className="w-4.5 h-4.5 group-hover:rotate-12 transition-transform" />
                Analyze My Resume
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.03, borderColor: 'rgba(34,197,94,0.5)' }}
                whileTap={{ scale: 0.97 }}
                onClick={() => scrollTo('#hero-features')}
                className="flex items-center gap-2 px-7 py-4 rounded-2xl border border-[rgba(34,197,94,0.2)] text-green-300 font-semibold text-base glass-card hover:bg-green-500/5 transition-all duration-200">
                Learn More
                <ChevronDown className="w-4 h-4" />
              </motion.button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.6 }}
              className="flex items-center gap-8 pt-2">
              {[
                { val: '18+', label: 'Career Tracks' },
                { val: '92%', label: 'Match Accuracy' },
                { val: '<15s', label: 'Analysis Time' },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-2xl font-extrabold text-green-400">{stat.val}</div>
                  <div className="text-xs text-green-100/40 uppercase tracking-wider mt-0.5">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="flex justify-center lg:justify-end">
            <HeroIllustration />
          </motion.div>
        </div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="flex justify-center mt-16">
          <button onClick={() => scrollTo('#hero-features')}
            className="flex flex-col items-center gap-2 text-green-400/40 hover:text-green-400 transition-colors group">
            <span className="text-xs uppercase tracking-widest">Scroll</span>
            <motion.div animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>
              <ChevronDown className="w-5 h-5" />
            </motion.div>
          </button>
        </motion.div>
      </div>

      {/* Feature cards */}
      <div id="hero-features" className="relative max-w-7xl mx-auto px-6 md:px-10 mt-32">
        <InViewWrapper>
          <div className="text-center mb-14 space-y-3">
            <span className="text-xs uppercase tracking-widest text-green-500 font-semibold">
              Everything you need
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Powered by Advanced AI
            </h2>
            <p className="text-green-100/50 max-w-xl mx-auto">
              Six interconnected capabilities that take you from resume to ready in one seamless flow.
            </p>
          </div>
        </InViewWrapper>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURE_CARDS.map((card, i) => {
            const Icon = card.icon;
            return (
              <InViewWrapper key={card.title} delay={i * 0.08}>
                <motion.div
                  whileHover={{ y: -6, boxShadow: '0 20px 60px rgba(34,197,94,0.1)' }}
                  transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                  className="glass-card rounded-2xl p-6 h-full cursor-default group border border-[rgba(34,197,94,0.1)] hover:border-[rgba(34,197,94,0.25)] transition-colors duration-300">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${card.color} border border-green-500/20 flex items-center justify-center mb-5 group-hover:shadow-[0_0_20px_rgba(34,197,94,0.2)] transition-shadow duration-300`}>
                    <Icon className="w-5 h-5 text-green-400" />
                  </div>
                  <h3 className="text-base font-semibold text-white mb-2 tracking-tight">{card.title}</h3>
                  <p className="text-sm text-green-100/50 leading-relaxed">{card.desc}</p>
                </motion.div>
              </InViewWrapper>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── ANALYZER SECTION ─────────────────────────── */

function AnalyzerSection() {
  const [phase, setPhase] = useState('upload'); // upload | roles | gap | roadmap
  const [dragging, setDragging] = useState(false);
  const [fileName, setFileName] = useState('');
  const [loading, setLoading] = useState(false);
  const [selectedRole, setSelectedRole] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const inputRef = useRef(null);

  const handleFile = (file) => {
    if (!file) return;
    setFileName(file.name);
    setLoading(true);
    setTimeout(() => { setLoading(false); setPhase('roles'); }, 2200);
  };

  const onDrop = (e) => {
    e.preventDefault(); setDragging(false);
    handleFile(e.dataTransfer.files?.[0]);
  };

  const confirmSelection = () => {
    if (!selectedRole) return;
    setPhase('gap');
    setTimeout(() => {}, 400);
  };

  const allRoles = [...POPULAR_ROLES, 'AI Researcher', 'DevOps Engineer', 'Platform Engineer', 'Web3 Developer'];
  const filtered = searchQuery
    ? allRoles.filter(r => r.toLowerCase().includes(searchQuery.toLowerCase()))
    : allRoles;

  return (
    <section id="analyzer" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="blob blob-1 w-[700px] h-[700px] bg-emerald-600 top-0 right-[-20%]" style={{ opacity: 0.1 }} />
        <div className="blob blob-2 w-[500px] h-[500px] bg-green-500 bottom-0 left-[-10%]" style={{ opacity: 0.08 }} />
      </div>

      <div className="relative max-w-5xl mx-auto px-6 md:px-10">
        {/* Header */}
        <InViewWrapper>
          <div className="text-center mb-16 space-y-4">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[rgba(34,197,94,0.2)] bg-green-500/[0.05] text-green-500 text-xs font-semibold uppercase tracking-wider">
              <Zap className="w-3 h-3" /> Core Feature
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">
              Analyze Your Resume
            </h2>
            <p className="text-green-100/50 text-lg max-w-xl mx-auto">
              Upload your resume and discover your ideal career path with AI precision.
            </p>

            {/* Progress steps */}
            <div className="flex items-center justify-center gap-2 pt-4">
              {['Upload', 'Top Roles', 'Gap Analysis', 'Roadmap'].map((step, i) => {
                const phaseMap = { upload: 0, roles: 1, gap: 2, roadmap: 3 };
                const cur = phaseMap[phase];
                const done = i < cur;
                const active = i === cur;
                return (
                  <React.Fragment key={step}>
                    <div className={`flex items-center gap-1.5 text-xs font-medium transition-colors ${
                      active ? 'text-green-400' : done ? 'text-green-500/60' : 'text-green-900/60'
                    }`}>
                      <div className={`w-6 h-6 rounded-full border flex items-center justify-center text-[10px] font-bold transition-all ${
                        active ? 'border-green-400 bg-green-500/20 text-green-300' :
                        done ? 'border-green-600 bg-green-600/20 text-green-400' :
                        'border-green-900/50 text-green-900'
                      }`}>
                        {done ? '✓' : i + 1}
                      </div>
                      <span className="hidden sm:inline">{step}</span>
                    </div>
                    {i < 3 && <div className={`w-8 h-px transition-colors ${done ? 'bg-green-600' : 'bg-green-900/30'}`} />}
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        </InViewWrapper>

        {/* ── PHASE: UPLOAD ── */}
        <AnimatePresence mode="wait">
          {phase === 'upload' && (
            <motion.div key="upload"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.4 }}>
              {loading ? (
                <div className="glass-card rounded-3xl border border-[rgba(34,197,94,0.15)] p-16 text-center space-y-6">
                  <div className="relative mx-auto w-20 h-20">
                    <div className="w-20 h-20 rounded-2xl border border-green-500/30 bg-green-500/5 flex items-center justify-center">
                      <Brain className="w-9 h-9 text-green-400" />
                    </div>
                    <motion.div className="absolute inset-0 rounded-2xl border-2 border-green-400"
                      animate={{ opacity: [0.2, 0.8, 0.2], scale: [1, 1.15, 1] }}
                      transition={{ repeat: Infinity, duration: 1.5 }} />
                  </div>
                  <div>
                    <p className="text-white font-semibold text-lg">Analyzing your resume…</p>
                    <p className="text-green-400/60 text-sm mt-1">{fileName}</p>
                  </div>
                  <div className="space-y-3 max-w-sm mx-auto">
                    {['Extracting skills & experience', 'Semantic role matching', 'Building career profile'].map((line, i) => (
                      <motion.div key={line} initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }} transition={{ delay: i * 0.5 }}
                        className="flex items-center gap-3 text-sm text-green-100/70">
                        <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                        {line}
                      </motion.div>
                    ))}
                  </div>
                </div>
              ) : (
                <label
                  htmlFor="resume-upload"
                  onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
                  onDragLeave={() => setDragging(false)}
                  onDrop={onDrop}
                  className={`upload-zone block rounded-3xl border-2 border-dashed p-20 text-center cursor-pointer transition-all duration-300 ${
                    dragging ? 'drag-active border-green-400' : 'border-[rgba(34,197,94,0.2)]'
                  }`}>
                  <input ref={inputRef} id="resume-upload" type="file" accept=".pdf,.docx,.txt"
                    className="sr-only" onChange={(e) => handleFile(e.target.files?.[0])} />

                  <div className="space-y-6">
                    <motion.div animate={{ y: dragging ? -8 : 0 }} transition={{ duration: 0.3 }}
                      className="mx-auto w-20 h-20 rounded-2xl border border-[rgba(34,197,94,0.3)] bg-green-500/[0.06] flex items-center justify-center group-hover:shadow-[0_0_40px_rgba(34,197,94,0.2)]">
                      <Upload className="w-9 h-9 text-green-400" />
                    </motion.div>
                    <div>
                      <p className="text-xl font-semibold text-white">Drop your resume here</p>
                      <p className="text-green-100/40 text-sm mt-1">or click to browse files</p>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.04, boxShadow: '0 0 30px rgba(34,197,94,0.3)' }}
                      whileTap={{ scale: 0.97 }}
                      type="button"
                      onClick={(e) => { e.preventDefault(); inputRef.current?.click(); }}
                      className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 text-[#08120C] font-bold text-sm shadow-[0_0_20px_rgba(34,197,94,0.2)]">
                      <span className="flex items-center gap-2">
                        <FileText className="w-4 h-4" /> Choose Resume File
                      </span>
                    </motion.button>
                    <div className="flex items-center justify-center gap-4 text-[11px] uppercase tracking-widest text-green-900">
                      <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-green-700" />PDF</span>
                      <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-green-700" />DOCX</span>
                      <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-green-700" />TXT</span>
                    </div>
                  </div>
                </label>
              )}
            </motion.div>
          )}

          {/* ── PHASE: ROLES ── */}
          {phase === 'roles' && (
            <motion.div key="roles"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.4 }}
              className="space-y-10">

              {/* Top matched roles */}
              <div>
                <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                  <Star className="w-5 h-5 text-green-400" /> Top 5 Most Suitable Roles
                </h3>
                <div className="space-y-3">
                  {DEMO_ROLES.map((role, i) => {
                    const Icon = role.icon;
                    const isSelected = selectedRole === role.title;
                    return (
                      <motion.button key={role.title}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.08 }}
                        whileHover={{ x: 4 }}
                        onClick={() => setSelectedRole(role.title)}
                        className={`w-full flex items-center gap-5 p-5 rounded-2xl border transition-all duration-200 text-left ${
                          isSelected
                            ? 'border-green-400/50 bg-green-500/[0.08] shadow-[0_0_30px_rgba(34,197,94,0.15)]'
                            : 'border-[rgba(34,197,94,0.1)] glass-card hover:border-[rgba(34,197,94,0.25)]'
                        }`}>
                        <div className={`w-10 h-10 rounded-xl border flex items-center justify-center flex-shrink-0 transition-colors ${
                          isSelected ? 'border-green-400/50 bg-green-500/20 text-green-300' : 'border-green-900/50 bg-green-900/20 text-green-600'
                        }`}>
                          <Icon className="w-4.5 h-4.5" />
                        </div>
                        <div className="flex-1">
                          <p className="font-semibold text-white text-sm">{role.title}</p>
                          <div className="mt-2 h-1.5 w-full rounded-full bg-green-900/20 overflow-hidden">
                            <motion.div className="h-full rounded-full bg-gradient-to-r from-green-500 to-emerald-400"
                              initial={{ width: 0 }}
                              animate={{ width: `${role.score}%` }}
                              transition={{ delay: i * 0.1 + 0.3, duration: 0.8, ease: 'easeOut' }} />
                          </div>
                        </div>
                        <span className={`text-lg font-extrabold transition-colors ${isSelected ? 'text-green-300' : 'text-green-600'}`}>
                          {role.score}%
                        </span>
                        {isSelected && <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0" />}
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              {/* Divider */}
              <div className="flex items-center gap-4">
                <div className="flex-1 h-px bg-green-900/30" />
                <span className="text-xs text-green-700 font-semibold uppercase tracking-widest">or</span>
                <div className="flex-1 h-px bg-green-900/30" />
              </div>

              {/* Search dream role */}
              <div className="space-y-5">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <Search className="w-5 h-5 text-green-400" /> Search Your Dream Role
                </h3>
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-green-600 pointer-events-none" />
                  <input
                    type="text" placeholder="Type any role (e.g., MLOps Engineer, Blockchain Developer…)"
                    value={searchQuery}
                    onChange={(e) => { setSearchQuery(e.target.value); if (e.target.value) setSelectedRole(e.target.value); }}
                    className="w-full h-14 pl-11 pr-5 rounded-2xl border border-[rgba(34,197,94,0.15)] bg-[#101A14]/80 text-green-50 placeholder:text-green-800/60 text-sm focus:outline-none focus:border-green-500/50 focus:ring-1 focus:ring-green-500/20 transition-all"
                  />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-green-800 font-semibold mb-3">Popular</p>
                  <div className="flex flex-wrap gap-2">
                    {filtered.slice(0, 10).map((role) => (
                      <motion.button key={role}
                        whileHover={{ scale: 1.04 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => { setSelectedRole(role); setSearchQuery(role); }}
                        className={`skill-pill px-4 py-2 rounded-full border text-xs font-medium transition-all ${
                          selectedRole === role
                            ? 'bg-green-500/15 border-green-500/40 text-green-300'
                            : 'border-[rgba(34,197,94,0.15)] text-green-700 hover:text-green-400'
                        }`}>
                        {role}
                      </motion.button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Confirm */}
              <div className="flex justify-end pt-2">
                <motion.button
                  whileHover={{ scale: 1.03, boxShadow: '0 0 35px rgba(34,197,94,0.4)' }}
                  whileTap={{ scale: 0.97 }}
                  disabled={!selectedRole}
                  onClick={confirmSelection}
                  className={`flex items-center gap-2 px-8 py-4 rounded-2xl font-bold text-sm transition-all duration-200 ${
                    selectedRole
                      ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-[#08120C] shadow-[0_0_25px_rgba(34,197,94,0.3)]'
                      : 'bg-green-900/20 text-green-800 cursor-not-allowed'
                  }`}>
                  Confirm Selection <ArrowRight className="w-4 h-4" />
                </motion.button>
              </div>
            </motion.div>
          )}

          {/* ── PHASE: GAP ── */}
          {phase === 'gap' && (
            <motion.div key="gap"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.4 }}
              className="space-y-8">

              {/* Header card */}
              <div className="glass-card rounded-3xl border border-[rgba(34,197,94,0.15)] p-8 md:p-10">
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
                  <div className="flex-1 space-y-2">
                    <p className="text-xs uppercase tracking-widest text-green-500 font-semibold">Dream Role</p>
                    <h3 className="text-3xl font-extrabold text-white tracking-tight">{selectedRole}</h3>
                    <p className="text-green-100/50 text-sm">
                      <span className="text-green-400 font-semibold">{DEMO_GAP.covered.length}</span> skills aligned ·{' '}
                      <span className="text-amber-400 font-semibold">{DEMO_GAP.missing.length}</span> skills to acquire
                    </p>
                    <div className="flex flex-wrap gap-3 pt-3">
                      <div className="glass-card px-4 py-2 rounded-xl border border-[rgba(34,197,94,0.15)] text-center">
                        <p className="text-xs text-green-700 uppercase tracking-wide">Gap</p>
                        <p className="text-xl font-bold text-amber-400">{DEMO_GAP.gapPercent}%</p>
                      </div>
                      <div className="glass-card px-4 py-2 rounded-xl border border-[rgba(34,197,94,0.15)] text-center">
                        <p className="text-xs text-green-700 uppercase tracking-wide">Match</p>
                        <p className="text-xl font-bold text-green-400">{DEMO_GAP.matchScore}%</p>
                      </div>
                    </div>
                  </div>
                  <ProgressRing pct={DEMO_GAP.matchScore} size={140} />
                </div>
              </div>

              {/* Skills grid */}
              <div className="grid md:grid-cols-2 gap-5">
                {/* Covered */}
                <InViewWrapper>
                  <div className="glass-card rounded-2xl border border-green-500/10 p-6 h-full">
                    <h4 className="text-sm font-semibold text-green-400 flex items-center gap-2 mb-4">
                      <CheckCircle2 className="w-4 h-4" /> Skills Already Covered
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {DEMO_GAP.covered.map((s) => (
                        <span key={s} className="px-3 py-1.5 rounded-full border border-green-500/20 bg-green-500/[0.06] text-xs text-green-300 font-medium">{s}</span>
                      ))}
                    </div>
                  </div>
                </InViewWrapper>

                {/* Missing */}
                <InViewWrapper delay={0.1}>
                  <div className="glass-card rounded-2xl border border-amber-500/10 p-6 h-full">
                    <h4 className="text-sm font-semibold text-amber-400 flex items-center gap-2 mb-4">
                      <TrendingUp className="w-4 h-4" /> Skills to Acquire
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {DEMO_GAP.missing.map((s) => (
                        <span key={s} className="px-3 py-1.5 rounded-full border border-amber-500/20 bg-amber-500/[0.06] text-xs text-amber-300 font-medium">{s}</span>
                      ))}
                    </div>
                  </div>
                </InViewWrapper>

                {/* Strengths */}
                <InViewWrapper delay={0.15}>
                  <div className="glass-card rounded-2xl border border-emerald-500/10 p-6 h-full">
                    <h4 className="text-sm font-semibold text-emerald-400 flex items-center gap-2 mb-4">
                      <Award className="w-4 h-4" /> Strengths
                    </h4>
                    <ul className="space-y-2">
                      {DEMO_GAP.strengths.map((s) => (
                        <li key={s} className="flex items-start gap-2 text-xs text-green-100/60">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 flex-shrink-0" />{s}
                        </li>
                      ))}
                    </ul>
                  </div>
                </InViewWrapper>

                {/* Weaknesses */}
                <InViewWrapper delay={0.2}>
                  <div className="glass-card rounded-2xl border border-red-500/10 p-6 h-full">
                    <h4 className="text-sm font-semibold text-red-400 flex items-center gap-2 mb-4">
                      <Shield className="w-4 h-4" /> Areas to Improve
                    </h4>
                    <ul className="space-y-2">
                      {DEMO_GAP.weaknesses.map((s) => (
                        <li key={s} className="flex items-start gap-2 text-xs text-green-100/60">
                          <span className="w-1.5 h-1.5 rounded-full bg-red-400 mt-1.5 flex-shrink-0" />{s}
                        </li>
                      ))}
                    </ul>
                  </div>
                </InViewWrapper>
              </div>

              {/* Generate roadmap */}
              <div className="flex justify-center pt-2">
                <motion.button
                  whileHover={{ scale: 1.04, boxShadow: '0 0 45px rgba(34,197,94,0.5)' }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setPhase('roadmap')}
                  className="flex items-center gap-3 px-10 py-4 rounded-2xl bg-gradient-to-r from-green-500 to-emerald-500 text-[#08120C] font-bold text-base shadow-[0_0_30px_rgba(34,197,94,0.35)]">
                  <Map className="w-5 h-5" /> Generate My Roadmap
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </div>
            </motion.div>
          )}

          {/* ── PHASE: ROADMAP ── */}
          {phase === 'roadmap' && (
            <motion.div key="roadmap"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.4 }}
              className="space-y-8">

              <div className="text-center space-y-2">
                <h3 className="text-3xl font-extrabold text-white">
                  Your Path to <span className="gradient-text">{selectedRole}</span>
                </h3>
                <p className="text-green-100/50 text-sm">Personalized 8-month learning trajectory</p>
              </div>

              {/* Timeline */}
              <div className="relative">
                <div className="absolute left-8 top-0 bottom-0 w-px timeline-line" />

                <div className="space-y-6">
                  {ROADMAP_STEPS.map((step, i) => (
                    <InViewWrapper key={step.semester} delay={i * 0.12}>
                      <div className="relative pl-20">
                        {/* Node */}
                        <div className="absolute left-0 top-6 flex items-center justify-center w-16">
                          <div className="w-4 h-4 rounded-full border-2 border-green-400 bg-[#08120C] shadow-[0_0_16px_rgba(34,197,94,0.5)]" />
                        </div>

                        <motion.div
                          whileHover={{ x: 4, boxShadow: '0 8px 40px rgba(34,197,94,0.12)' }}
                          className="glass-card rounded-2xl border border-[rgba(34,197,94,0.12)] p-6 hover:border-[rgba(34,197,94,0.25)] transition-all duration-300">
                          <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                            <div>
                              <span className="text-[10px] uppercase tracking-widest text-green-600 font-semibold">{step.semester}</span>
                              <h4 className="text-lg font-bold text-white mt-0.5">{step.title}</h4>
                            </div>
                            <span className="px-3 py-1 rounded-full border border-[rgba(34,197,94,0.2)] bg-green-500/[0.06] text-green-400 text-xs font-semibold flex items-center gap-1.5">
                              <Award className="w-3 h-3" /> {step.cert}
                            </span>
                          </div>

                          <div className="grid md:grid-cols-2 gap-4">
                            <div>
                              <p className="text-[11px] uppercase tracking-wider text-green-700 font-semibold mb-2 flex items-center gap-1">
                                <BookOpen className="w-3 h-3" /> Learning Items
                              </p>
                              <ul className="space-y-1.5">
                                {step.items.map((item) => (
                                  <li key={item} className="flex items-start gap-2 text-xs text-green-100/60">
                                    <ChevronRight className="w-3 h-3 text-green-500 mt-0.5 flex-shrink-0" />{item}
                                  </li>
                                ))}
                              </ul>
                            </div>
                            <div className="rounded-xl border border-[rgba(34,197,94,0.1)] bg-green-500/[0.03] p-3 text-center flex flex-col items-center justify-center gap-2">
                              <div className="w-8 h-8 rounded-lg bg-green-500/10 flex items-center justify-center">
                                {step.type === 'foundation' && <GraduationCap className="w-4 h-4 text-green-400" />}
                                {step.type === 'intermediate' && <Brain className="w-4 h-4 text-green-400" />}
                                {step.type === 'advanced' && <Cpu className="w-4 h-4 text-green-400" />}
                                {step.type === 'final' && <Rocket className="w-4 h-4 text-green-400" />}
                              </div>
                              <span className="text-[10px] uppercase tracking-wider text-green-600 font-semibold capitalize">{step.type}</span>
                              <div className="flex items-center gap-1 text-xs text-green-500">
                                <Clock className="w-3 h-3" /> 8 weeks
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      </div>
                    </InViewWrapper>
                  ))}
                </div>
              </div>

              {/* Placement readiness */}
              <InViewWrapper>
                <div className="glass-card rounded-2xl border border-green-500/20 p-6 text-center space-y-3 glow-green">
                  <div className="w-12 h-12 rounded-xl bg-green-500/15 border border-green-500/20 flex items-center justify-center mx-auto">
                    <Rocket className="w-6 h-6 text-green-400" />
                  </div>
                  <h4 className="text-white font-bold text-lg">Placement Ready</h4>
                  <p className="text-green-100/50 text-sm max-w-md mx-auto">
                    Complete this roadmap and you'll have the skills, portfolio, and certifications to confidently apply to {selectedRole} roles.
                  </p>
                  <button onClick={() => { setPhase('upload'); setSelectedRole(''); setSearchQuery(''); setFileName(''); }}
                    className="mt-2 text-xs text-green-600 underline hover:text-green-400 transition-colors">
                    Start over with a new resume
                  </button>
                </div>
              </InViewWrapper>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

/* ─────────────────────────── DEVELOPER SECTION ─────────────────────────── */

function DeveloperSection() {
  const socialLinks = [
    { label: 'GitHub', icon: Github, href: '#', color: 'hover:border-white/40 hover:text-white' },
    { label: 'LinkedIn', icon: Linkedin, href: '#', color: 'hover:border-blue-400/40 hover:text-blue-400' },
    { label: 'Email', icon: Mail, href: '#', color: 'hover:border-green-400/40 hover:text-green-400' },
    { label: 'Portfolio', icon: Globe, href: '#', color: 'hover:border-purple-400/40 hover:text-purple-400' },
  ];

  return (
    <section id="developer" className="relative py-32 overflow-hidden">
      {/* Ambient */}
      <div className="blob blob-1 w-[500px] h-[500px] bg-green-500 top-0 left-[20%]" style={{ opacity: 0.07 }} />

      <div className="relative max-w-4xl mx-auto px-6 md:px-10">
        <InViewWrapper>
          <div className="text-center mb-16">
            <span className="text-xs uppercase tracking-widest text-green-500 font-semibold">The Builder</span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mt-3 tracking-tight">
              Meet the Developer
            </h2>
          </div>
        </InViewWrapper>

        <InViewWrapper delay={0.1}>
          <div className="glass-card rounded-3xl border border-[rgba(34,197,94,0.15)] p-10 md:p-14 text-center max-w-2xl mx-auto space-y-8">
            {/* Avatar */}
            <div className="relative inline-block">
              <div className="w-28 h-28 rounded-full border-2 border-[rgba(34,197,94,0.3)] bg-gradient-to-br from-green-900 to-emerald-900 flex items-center justify-center mx-auto shadow-[0_0_40px_rgba(34,197,94,0.2)]">
                <Users className="w-12 h-12 text-green-400" />
              </div>
              <div className="absolute bottom-1 right-1 w-5 h-5 rounded-full bg-green-400 border-2 border-[#08120C] shadow-[0_0_12px_#22C55E]" />
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-white">Sonakshi Kaushik</h3>
              <p className="text-green-400 text-sm font-medium">AI Developer · Full Stack Engineer</p>
              <p className="text-green-100/50 text-sm leading-relaxed max-w-sm mx-auto">
                Passionate about building AI-powered products that solve real problems. Focused on
                the intersection of machine learning, career development, and accessible technology.
              </p>
            </div>

            {/* Social buttons */}
            <div className="flex flex-wrap justify-center gap-3">
              {socialLinks.map(({ label, icon: Icon, href, color }) => (
                <motion.a key={label} href={href}
                  whileHover={{ y: -3, scale: 1.04 }} whileTap={{ scale: 0.96 }}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[rgba(34,197,94,0.15)] glass-card text-green-700 text-sm font-medium transition-all duration-200 ${color}`}>
                  <Icon className="w-4 h-4" />
                  {label}
                </motion.a>
              ))}
            </div>
          </div>
        </InViewWrapper>

        {/* Mission statement */}
        <InViewWrapper delay={0.2}>
          <div className="mt-12 text-center">
            <div className="inline-block glass-card rounded-2xl border border-[rgba(34,197,94,0.15)] px-8 py-6 max-w-xl">
              <div className="flex justify-center mb-4">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-green-400 text-green-400" />
                  ))}
                </div>
              </div>
              <p className="text-green-100/80 text-lg italic font-light leading-relaxed">
                "Building AI products that solve real-world problems and improve accessibility."
              </p>
            </div>
          </div>
        </InViewWrapper>
      </div>

      {/* Footer */}
      <div className="relative max-w-7xl mx-auto px-6 md:px-10 mt-24 pt-8 border-t border-[rgba(34,197,94,0.08)]">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center">
              <Brain className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="text-sm font-bold text-white">RoadMap<span className="text-green-400"> AI</span></span>
          </div>
          <p className="text-xs text-green-900">
            © 2026 RoadMap AI · Built with React, FastAPI & Claude
          </p>
          <div className="flex items-center gap-1.5 text-xs text-green-700">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            All systems operational
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── ROOT APP ─────────────────────────── */

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const sections = ['hero', 'analyzer', 'developer'];
    const observers = sections.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(id); },
        { threshold: 0.35 }
      );
      obs.observe(el);
      return obs;
    });
    return () => observers.forEach((o) => o?.disconnect());
  }, []);

  return (
    <div className="min-h-screen" style={{ background: '#08120C' }}>
      <Navbar activeSection={activeSection} />
      <HeroSection />
      <AnalyzerSection />
      <DeveloperSection />
    </div>
  );
}