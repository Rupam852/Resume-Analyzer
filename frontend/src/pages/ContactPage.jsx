import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext.jsx';
import { ArrowLeft, Mail, ExternalLink, Code2, User } from 'lucide-react';

const ContactPage = () => {
  const { user, navigate } = useContext(AuthContext);

  const contactEmail = import.meta.env.VITE_CONTACT_EMAIL || 'rupambairagya08@gmail.com';
  const repoUrl = import.meta.env.VITE_GITHUB_REPO_URL || 'https://github.com/Rupam852/Resume-Analyzer';
  const profileUrl = import.meta.env.VITE_GITHUB_PROFILE_URL || 'https://github.com/Rupam852';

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
          <div className="border-b border-divider pb-6">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              Contact &amp; Project Links
            </h1>
            <p className="text-sm text-muted mt-1.5">
              Reach out for support, bug reports, feature requests, or collaboration.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <a
              href={`mailto:${contactEmail}`}
              className="p-5 rounded-2xl border border-divider bg-content2/40 hover:bg-content2/80 hover:border-content4 transition-all flex flex-col gap-3"
            >
              <div className="w-10 h-10 rounded-xl bg-primary/15 border border-primary/25 flex items-center justify-center text-primary">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-semibold text-base text-foreground">Email Support</h2>
                <p className="text-xs text-muted mt-1 break-all">{contactEmail}</p>
              </div>
            </a>

            <a
              href={repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 rounded-2xl border border-divider bg-content2/40 hover:bg-content2/80 hover:border-content4 transition-all flex flex-col gap-3"
            >
              <div className="w-10 h-10 rounded-xl bg-secondary/15 border border-secondary/25 flex items-center justify-center text-secondary">
                <Code2 className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-semibold text-base text-foreground inline-flex items-center gap-1.5">
                  <span>GitHub Repo</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </h2>
                <p className="text-xs text-muted mt-1">Source code, issues &amp; contributions</p>
              </div>
            </a>

            <a
              href={profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 rounded-2xl border border-divider bg-content2/40 hover:bg-content2/80 hover:border-content4 transition-all flex flex-col gap-3"
            >
              <div className="w-10 h-10 rounded-xl bg-success/15 border border-success/25 flex items-center justify-center text-success">
                <User className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-semibold text-base text-foreground inline-flex items-center gap-1.5">
                  <span>Developer Profile</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </h2>
                <p className="text-xs text-muted mt-1">github.com/Rupam852</p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
