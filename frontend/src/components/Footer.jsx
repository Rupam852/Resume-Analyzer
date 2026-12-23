import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext.jsx';
import { FileCheck2, Mail, ExternalLink } from 'lucide-react';

const Footer = () => {
  const { navigate } = useContext(AuthContext);

  const contactEmail = import.meta.env.VITE_CONTACT_EMAIL || 'rupambairagya08@gmail.com';
  const repoUrl = import.meta.env.VITE_GITHUB_REPO_URL || 'https://github.com/Rupam852/Resume-Analyzer';

  return (
    <footer className="w-full border-t border-divider bg-content1/60 backdrop-blur-md relative z-10 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-8 border-b border-divider">
          {/* Brand */}
          <div className="md:col-span-2 space-y-3">
            <button
              type="button"
              onClick={() => navigate('landing')}
              className="flex items-center gap-2.5 cursor-pointer rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <div className="w-8 h-8 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center text-primary">
                <FileCheck2 className="w-4 h-4" />
              </div>
              <span className="text-base font-bold tracking-tight text-foreground">
                ResumeAnalyzer<span className="text-primary">.AI</span>
              </span>
            </button>
            <p className="text-xs sm:text-sm text-muted max-w-md leading-relaxed">
              Enterprise-grade ATS resume evaluator with PDF/OCR parsing, portfolio crawling, keyword gap analysis, and printable reports.
            </p>
            <div className="inline-flex items-center gap-1.5 text-xs text-subtle pt-1">
              <span className="w-1.5 h-1.5 rounded-full bg-success" />
              <span>ATS Parser &amp; Portfolio Crawler Active</span>
            </div>
          </div>

          {/* Connect */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground">
              Connect
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-muted">
              <li>
                <a
                  href={`mailto:${contactEmail}`}
                  className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-primary shrink-0" />
                  <span className="truncate">{contactEmail}</span>
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('contact')}
                  className="hover:text-foreground transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
                >
                  Contact Support
                </button>
              </li>
              <li>
                <a
                  href={repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors"
                >
                  <span>GitHub Repository</span>
                  <ExternalLink className="w-3 h-3 shrink-0" />
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground">
              Legal
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-muted">
              <li>
                <button
                  type="button"
                  onClick={() => navigate('terms')}
                  className="hover:text-foreground transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
                >
                  Terms of Service
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('privacy')}
                  className="hover:text-foreground transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
                >
                  Privacy Policy
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted">
          <span>© 2026 ResumeAnalyzer.AI. All rights reserved.</span>
          <span>Built with HeroUI Design System</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
