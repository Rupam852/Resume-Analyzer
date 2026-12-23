import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext.jsx';
import {
  ShieldAlert,
  Cpu,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  FileSearch,
  Upload,
  FileCode,
  Globe,
  Award,
  TrendingUp,
  Download,
  Clock,
  HelpCircle
} from 'lucide-react';

const LandingPage = () => {
  const { user, navigate } = useContext(AuthContext);

  const features = [
    {
      icon: <Cpu className="w-5 h-5 text-primary" />,
      badge: 'ATS Engine',
      title: 'ATS Simulator Matrix',
      desc: 'Run your resume against enterprise parsing models to expose keyword density, formatting issues, and role alignment gaps in seconds.',
      iconBg: 'bg-primary/12 border-primary/25',
    },
    {
      icon: <ShieldAlert className="w-5 h-5 text-danger" />,
      badge: 'Red Flags',
      title: 'Structural Health Check',
      desc: 'Detect passive phrasing, weak section headers, missing contact details, and layout patterns that trigger automated rejections.',
      iconBg: 'bg-danger/12 border-danger/25',
    },
    {
      icon: <Sparkles className="w-5 h-5 text-secondary" />,
      badge: 'Multi-Model',
      title: 'Multi-Engine Intelligence',
      desc: 'Powered by Gemini Flash, OpenAI GPT-4o-mini, or Groq Llama-3.3-70B for fast, structured, and reliable evaluation reports.',
      iconBg: 'bg-secondary/12 border-secondary/25',
    },
    {
      icon: <CheckCircle2 className="w-5 h-5 text-success" />,
      badge: 'Impact Score',
      title: 'Quantifiable Impact Insights',
      desc: 'Measure how well your achievements are backed by real metrics and get clear, prioritized recommendations to improve shortlist odds.',
      iconBg: 'bg-success/12 border-success/25',
    },
  ];

  const steps = [
    {
      step: '01',
      title: 'Provide Your Resume',
      desc: 'Upload a PDF or image (with built-in OCR), paste raw resume text, or enter your public portfolio website URL.',
      icon: <Upload className="w-5 h-5 text-primary" />,
    },
    {
      step: '02',
      title: 'Add Target Job Description',
      desc: 'Optionally paste the job posting you are applying to so the evaluator can measure role-specific keyword coverage.',
      icon: <FileCode className="w-5 h-5 text-secondary" />,
    },
    {
      step: '03',
      title: 'Review & Export Report',
      desc: 'Inspect your ATS score, red flags, missing keywords, and structural checklist — then export a print-ready PDF.',
      icon: <Download className="w-5 h-5 text-success" />,
    },
  ];

  const inputModes = [
    {
      icon: <Upload className="w-5 h-5 text-primary" />,
      title: 'PDF & Image OCR',
      desc: 'Parses text-based PDFs directly and extracts text from JPG/PNG resume screenshots using Tesseract OCR.',
    },
    {
      icon: <FileCode className="w-5 h-5 text-secondary" />,
      title: 'Raw Text Console',
      desc: 'Paste plain text directly from Word, Google Docs, or LaTeX drafts for instant evaluation without uploading files.',
    },
    {
      icon: <Globe className="w-5 h-5 text-success" />,
      title: 'Portfolio Link Crawler',
      desc: 'Enter your personal portfolio URL to extract bio, projects, and experience sections into the ATS pipeline.',
    },
  ];

  const faqs = [
    {
      q: 'Which file formats are supported?',
      a: 'You can upload PDF, JPG, JPEG, and PNG files up to 10MB, paste raw text directly, or submit a public portfolio URL.',
    },
    {
      q: 'Do I need to provide a job description?',
      a: 'No, it is optional. Without a job description, your resume is evaluated against your target job role; with one, you get a tailored keyword gap analysis.',
    },
    {
      q: 'Can I revisit or delete my past scans?',
      a: 'Yes. Every evaluation is saved to your Recent Scans history in the dashboard, where you can reopen full reports or delete records anytime.',
    },
    {
      q: 'How do I download the evaluation report?',
      a: 'On any report page, click Export PDF to generate a clean, high-contrast printable report using your browser’s PDF save dialog.',
    },
  ];

  const sampleRadius = 42;
  const sampleCirc = 2 * Math.PI * sampleRadius;
  const sampleOffset = sampleCirc - (86 / 100) * sampleCirc;

  return (
    <div className="flex-grow bg-background text-foreground flex flex-col relative overflow-hidden">
      <div className="heroui-ambient" />

      <main className="flex-grow max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-14 sm:py-20 relative z-10 space-y-24">
        {/* 1. Hero Section */}
        <section className="flex flex-col items-center text-center">
          <h1 className="font-bold tracking-tight text-4xl sm:text-5xl md:text-6xl max-w-4xl leading-[1.1] text-foreground">
            Optimize your resume for{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-[#338ef7] to-secondary">
              enterprise ATS
            </span>{' '}
            before you apply.
          </h1>

          <p className="text-muted text-base sm:text-lg max-w-2xl mt-6 leading-relaxed">
            Upload a PDF or image, paste raw resume text, or scan your portfolio link. Get an instant ATS match score, missing keyword list, and printable report.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => navigate(user ? 'dashboard' : 'register')}
              className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground text-sm sm:text-base font-semibold shadow-[0_6px_20px_0_rgba(0,111,238,0.35)] active:scale-[0.97] transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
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

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-muted">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-success" />
              PDF &amp; Image OCR
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-success" />
              Job Description Matching
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-success" />
              Print-Ready PDF Export
            </span>
          </div>
        </section>

        {/* 2. Sample Report Preview Card */}
        <section aria-label="Sample ATS report preview">
          <div className="heroui-card p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
            <div className="flex flex-col items-center justify-center text-center">
              <span className="text-[11px] font-medium text-muted uppercase tracking-wider mb-3">
                Sample Evaluation Preview
              </span>
              <div className="relative w-32 h-32 flex items-center justify-center">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 112 112" aria-hidden="true">
                  <circle
                    cx="56"
                    cy="56"
                    r={sampleRadius}
                    stroke="var(--heroui-content3)"
                    strokeWidth="8"
                    fill="transparent"
                  />
                  <circle
                    cx="56"
                    cy="56"
                    r={sampleRadius}
                    stroke="var(--heroui-success)"
                    strokeWidth="8"
                    strokeDasharray={sampleCirc}
                    strokeDashoffset={sampleOffset}
                    strokeLinecap="round"
                    fill="transparent"
                  />
                </svg>
                <div className="absolute text-center">
                  <span className="text-3xl font-bold tabular-nums text-success">86%</span>
                  <span className="block text-[10px] font-medium text-muted">ATS Match</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-2 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-content2/50 border border-divider">
                  <span className="text-xs text-muted block mb-1.5">Shortlist Probability</span>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-success/15 border border-success/25 text-success text-xs font-semibold">
                    <Award className="w-3.5 h-3.5" />
                    <span>High Shortlist Odds</span>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-content2/50 border border-divider">
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="text-muted inline-flex items-center gap-1">
                      <TrendingUp className="w-3.5 h-3.5 text-primary" />
                      Quantifiable Impact
                    </span>
                    <span className="font-semibold tabular-nums text-primary">78%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-content3 overflow-hidden">
                    <div className="h-full rounded-full bg-primary w-[78%]" />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-xs font-medium text-muted block">
                  Sample Missing Keywords Detected
                </span>
                <div className="flex flex-wrap gap-2">
                  {['TypeScript', 'CI/CD Pipelines', 'REST API Design', 'Unit Testing'].map((kw) => (
                    <span
                      key={kw}
                      className="px-3 py-1 rounded-full border border-primary/25 bg-primary/10 text-primary text-xs font-medium"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. How It Works */}
        <section>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              How it works
            </h2>
            <p className="text-sm sm:text-base text-muted mt-2">
              Three simple steps from raw resume to actionable ATS feedback.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {steps.map((item) => (
              <div key={item.step} className="heroui-card p-6 flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-content2 border border-divider flex items-center justify-center">
                    {item.icon}
                  </div>
                  <span className="text-xs font-mono font-semibold text-muted tabular-nums">
                    STEP {item.step}
                  </span>
                </div>
                <div>
                  <h3 className="font-semibold text-base text-foreground mb-1.5">{item.title}</h3>
                  <p className="text-sm text-muted leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Core Capabilities */}
        <section>
          <div className="w-full flex items-center gap-4 mb-10">
            <div className="h-px flex-grow bg-divider" />
            <span className="text-xs font-medium text-muted uppercase tracking-widest">
              Core Capabilities
            </span>
            <div className="h-px flex-grow bg-divider" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 w-full">
            {features.map((feat, idx) => (
              <div
                key={idx}
                className="heroui-card p-6 sm:p-7 flex flex-col sm:flex-row gap-4 items-start hover:border-content4 transition-colors duration-200"
              >
                <div className={`p-3 rounded-xl border ${feat.iconBg} shrink-0`}>
                  {feat.icon}
                </div>
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-base text-foreground">
                      {feat.title}
                    </h3>
                    <span className="px-2 py-0.5 rounded-full bg-content2 text-subtle text-[11px] font-medium">
                      {feat.badge}
                    </span>
                  </div>
                  <p className="text-muted text-sm leading-relaxed">
                    {feat.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 5. Flexible Input Methods */}
        <section>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              Analyze any resume format
            </h2>
            <p className="text-sm sm:text-base text-muted mt-2">
              Whether your resume is a PDF, screenshot, plain text, or live portfolio site.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {inputModes.map((mode) => (
              <div key={mode.title} className="heroui-card p-6 space-y-3">
                <div className="w-10 h-10 rounded-xl bg-content2 border border-divider flex items-center justify-center">
                  {mode.icon}
                </div>
                <h3 className="font-semibold text-base text-foreground">{mode.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{mode.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 6. FAQ Section */}
        <section>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              Frequently asked questions
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {faqs.map((item) => (
              <div key={item.q} className="heroui-card p-6 space-y-2">
                <h3 className="font-semibold text-sm sm:text-base text-foreground flex items-start gap-2">
                  <HelpCircle className="w-4 h-4 text-primary shrink-0 mt-1" />
                  <span>{item.q}</span>
                </h3>
                <p className="text-sm text-muted leading-relaxed pl-6">{item.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 7. Bottom CTA Banner */}
        <section>
          <div className="heroui-card p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left">
              <h2 className="text-2xl font-bold tracking-tight text-foreground">
                Ready to test your resume?
              </h2>
              <p className="text-sm sm:text-base text-muted max-w-xl">
                Run an ATS evaluation now, spot missing keywords, and keep track of your improvements over time.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate(user ? 'dashboard' : 'register')}
              className="shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground text-sm font-semibold shadow-[0_6px_20px_0_rgba(0,111,238,0.35)] active:scale-[0.97] transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <Clock className="w-4 h-4" />
              <span>{user ? 'Go to Dashboard' : 'Get Started Free'}</span>
            </button>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-divider bg-content1/60 py-6 relative z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted">
          <span>© 2026 ResumeAnalyzer.AI. All rights reserved.</span>
          <span className="inline-flex items-center gap-1.5 text-subtle">
            <span className="w-1.5 h-1.5 rounded-full bg-success" />
            ATS Parser &amp; Portfolio Crawler Active
          </span>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
