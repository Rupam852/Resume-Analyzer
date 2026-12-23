import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext.jsx';
import { ShieldAlert, Cpu, Sparkles, CheckCircle2, ArrowRight, FileSearch } from 'lucide-react';

const LandingPage = () => {
  const { user, navigate } = useContext(AuthContext);

  const features = [
    {
      icon: <Cpu className="w-5 h-5 text-primary" />,
      badge: 'ATS Engine',
      title: 'ATS Simulator Matrix',
      desc: 'Run your resume against enterprise parsing models to expose keyword density, formatting issues, and role alignment gaps in seconds.',
      iconBg: 'bg-primary/15 border-primary/25',
    },
    {
      icon: <ShieldAlert className="w-5 h-5 text-danger" />,
      badge: 'Red Flags',
      title: 'Structural Health Check',
      desc: 'Detect passive phrasing, weak section headers, missing contact details, and layout patterns that trigger automated rejections.',
      iconBg: 'bg-danger/15 border-danger/25',
    },
    {
      icon: <Sparkles className="w-5 h-5 text-secondary" />,
      badge: 'Multi-Model',
      title: 'Multi-Engine Intelligence',
      desc: 'Powered by Gemini Flash, OpenAI GPT-4o-mini, or Groq Llama-3.3-70B for fast, structured, and reliable evaluation reports.',
      iconBg: 'bg-secondary/15 border-secondary/25',
    },
    {
      icon: <CheckCircle2 className="w-5 h-5 text-success" />,
      badge: 'Impact Score',
      title: 'Quantifiable Impact Insights',
      desc: 'Measure how well your achievements are backed by real metrics and get clear, prioritized recommendations to improve shortlist odds.',
      iconBg: 'bg-success/15 border-success/25',
    },
  ];

  return (
    <div className="flex-grow bg-background text-foreground flex flex-col relative overflow-hidden">
      <div className="heroui-ambient" />

      {/* Main Hero + Features */}
      <main className="flex-grow max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-16 sm:py-24 relative z-10 flex flex-col items-center">
        {/* HeroUI Flat Chip */}
        <div className="mb-8 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/15 border border-primary/25 text-xs font-medium text-primary">
          <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
          <span>Multi-Engine AI Resume Evaluator</span>
        </div>

        {/* Hero Headline */}
        <h1 className="text-center font-bold tracking-tight text-4xl sm:text-5xl md:text-6xl max-w-4xl leading-[1.1] text-foreground">
          Optimize your resume for{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-[#338ef7] to-secondary">
            enterprise ATS
          </span>{' '}
          before you apply.
        </h1>

        {/* Subtitle */}
        <p className="text-center text-zinc-400 text-base sm:text-lg max-w-2xl mt-6 leading-relaxed">
          Upload a PDF or image, paste raw resume text, or scan your portfolio link. Get an instant ATS match score, missing keyword list, and printable report.
        </p>

        {/* CTA Buttons */}
        <div className="mt-10 mb-20 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => navigate(user ? 'dashboard' : 'register')}
            className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground text-sm sm:text-base font-semibold shadow-[0_6px_20px_0_rgba(0,111,238,0.4)] active:scale-[0.97] transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <FileSearch className="w-4 h-4" />
            <span>{user ? 'Open Analyzer' : 'Scan Your Resume'}</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </button>

          {!user && (
            <button
              type="button"
              onClick={() => navigate('login')}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-content1 hover:bg-content2 border border-divider text-foreground text-sm sm:text-base font-medium active:scale-[0.97] transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              Sign In
            </button>
          )}
        </div>

        {/* Section Divider */}
        <div className="w-full flex items-center gap-4 mb-12">
          <div className="h-px flex-grow bg-divider" />
          <span className="text-xs font-medium text-zinc-400 uppercase tracking-widest">
            Core Capabilities
          </span>
          <div className="h-px flex-grow bg-divider" />
        </div>

        {/* HeroUI Bento Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 w-full">
          {features.map((feat, idx) => (
            <div
              key={idx}
              className="heroui-card p-6 sm:p-7 flex flex-col sm:flex-row gap-4 items-start hover:border-zinc-700 transition-colors duration-200"
            >
              <div className={`p-3 rounded-xl border ${feat.iconBg} shrink-0`}>
                {feat.icon}
              </div>
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <h2 className="font-semibold text-base text-foreground">
                    {feat.title}
                  </h2>
                  <span className="px-2 py-0.5 rounded-full bg-content2 text-zinc-300 text-[11px] font-medium">
                    {feat.badge}
                  </span>
                </div>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  {feat.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-divider bg-content1/40 py-6 relative z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-zinc-500">
          <span>© 2026 ResumeAnalyzer.AI. All rights reserved.</span>
          <span className="inline-flex items-center gap-1.5 text-zinc-400">
            <span className="w-1.5 h-1.5 rounded-full bg-success" />
            ATS Parser &amp; Portfolio Crawler Active
          </span>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
