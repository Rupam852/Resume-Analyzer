import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext.jsx';
import { ArrowLeft, ShieldCheck } from 'lucide-react';

const PrivacyPage = () => {
  const { user, navigate } = useContext(AuthContext);

  const sections = [
    {
      title: '1. Information We Collect',
      body: 'When you register or sign in (including via Google OAuth), we collect your name, email address, target job role, and profile avatar URL. We also store the resume analysis results and optional job descriptions you submit so you can view your scan history.',
    },
    {
      title: '2. How We Use Your Data',
      body: 'Your information is used strictly to authenticate your account, run AI-based resume evaluations, display your evaluation history, and improve platform reliability. We do not sell your personal data or resume content to third parties.',
    },
    {
      title: '3. AI Processing',
      body: 'Submitted resume text, OCR-extracted text, and portfolio content are sent to the configured AI provider (such as Gemini, OpenAI, or Groq) solely to generate your ATS evaluation report.',
    },
    {
      title: '4. Local Storage & Theme Preferences',
      body: 'We use browser localStorage to keep you signed in (JWT session token) and to remember your Light/Dark mode preference.',
    },
    {
      title: '5. Data Retention & Deletion',
      body: 'You can permanently delete any individual resume analysis record from your Dashboard Recent Scans list at any time. For full account deletion requests, please reach out via our Contact page.',
    },
  ];

  return (
    <div className="flex-grow bg-background text-foreground px-4 sm:px-6 lg:px-8 py-12 relative overflow-hidden">
      <div className="heroui-ambient" />

      <div className="max-w-4xl mx-auto relative z-10 space-y-6">
        <button
          type="button"
          onClick={() => navigate(user ? 'dashboard' : 'landing')}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-divider bg-content1 hover:bg-content2 text-xs sm:text-sm font-medium text-foreground transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>

        <div className="heroui-card p-6 sm:p-10 space-y-8">
          <div className="border-b border-divider pb-6 flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-success/15 border border-success/25 flex items-center justify-center text-success shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                Privacy Policy
              </h1>
              <p className="text-xs sm:text-sm text-muted mt-1">
                Last updated: December 2026
              </p>
            </div>
          </div>

          <div className="space-y-6">
            {sections.map((sec) => (
              <section key={sec.title} className="space-y-2">
                <h2 className="text-base sm:text-lg font-semibold text-foreground">
                  {sec.title}
                </h2>
                <p className="text-sm text-muted leading-relaxed">
                  {sec.body}
                </p>
              </section>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPage;
