import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext.jsx';
import {
  ArrowLeft,
  TrendingUp,
  AlertTriangle,
  HelpCircle,
  ListChecks,
  FileText,
  ShieldAlert,
  Award,
  Download,
  CheckCircle2,
  XCircle
} from 'lucide-react';

const ResultsView = () => {
  const { getAuthHeaders, API_URL, navigate, params } = useContext(AuthContext);
  const id = params.id;

  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchAnalysis = async () => {
      try {
        const response = await axios.get(`${API_URL}/api/resume/${id}`, getAuthHeaders());
        setAnalysis(response.data);
      } catch (err) {
        console.error('Failed to load analysis results:', err);
        setError(
          err.response?.data?.error ||
          'Failed to retrieve analysis records. It may have been deleted or access is restricted.'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchAnalysis();
  }, [id, API_URL]);

  if (loading) {
    return (
      <div className="flex-grow flex items-center justify-center bg-background text-foreground relative">
        <div className="heroui-ambient" />
        <div className="flex flex-col items-center gap-4 relative z-10">
          <div className="h-9 w-9 animate-spin rounded-full border-3 border-primary border-t-transparent" />
          <p className="text-xs font-medium text-zinc-400">Loading evaluation report...</p>
        </div>
      </div>
    );
  }

  if (error || !analysis) {
    return (
      <div className="flex-grow bg-background flex items-center justify-center p-4 relative">
        <div className="heroui-ambient" />
        <div className="heroui-card max-w-md w-full p-8 text-center relative z-10">
          <div className="w-12 h-12 mx-auto mb-4 rounded-2xl bg-danger/15 border border-danger/25 flex items-center justify-center text-danger">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <h2 className="text-lg font-bold text-foreground mb-2">Report Unavailable</h2>
          <p className="text-zinc-400 text-sm leading-relaxed mb-6">
            {error || 'The requested analysis record is inaccessible or does not exist.'}
          </p>
          <button
            type="button"
            onClick={() => navigate('dashboard')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-sm active:scale-[0.97] transition-all cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  const parseJsonArray = (data) => {
    if (!data) return [];
    if (Array.isArray(data)) return data;
    try {
      const parsed = JSON.parse(data);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  };

  const strengths = parseJsonArray(analysis.strengths);
  const weaknesses = parseJsonArray(analysis.weaknesses);
  const structuralImprovements = parseJsonArray(analysis.structuralImprovements);
  const missingKeywords = parseJsonArray(analysis.missingKeywords);

  let rawResponse = {};
  try {
    if (analysis.rawAiResponse) {
      rawResponse = JSON.parse(analysis.rawAiResponse);
    }
  } catch (err) {
    console.error('Failed to parse raw AI response:', err);
  }

  const redFlags = parseJsonArray(rawResponse.redFlags);
  const quantifiableImpactScore = rawResponse.quantifiableImpactScore !== undefined
    ? rawResponse.quantifiableImpactScore
    : 0;

  const getSemanticTone = (val) => {
    if (val >= 80) {
      return {
        hex: '#17c964',
        text: 'text-success',
        chip: 'bg-success/15 border-success/25 text-success',
        bar: 'bg-success'
      };
    }
    if (val >= 50) {
      return {
        hex: '#f5a524',
        text: 'text-warning',
        chip: 'bg-warning/15 border-warning/25 text-warning',
        bar: 'bg-warning'
      };
    }
    return {
      hex: '#f31260',
      text: 'text-danger',
      chip: 'bg-danger/15 border-danger/25 text-danger',
      bar: 'bg-danger'
    };
  };

  const score = analysis.atsScore;
  const scoreTone = getSemanticTone(score);
  const impactTone = getSemanticTone(quantifiableImpactScore);

  const radius = 52;
  const strokeWidth = 8;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className="flex-grow bg-background text-foreground px-4 sm:px-6 lg:px-8 py-8 relative overflow-hidden">
      <div className="heroui-ambient" />

      <div className="max-w-7xl mx-auto space-y-6 relative z-10">
        {/* Header Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-divider pb-5">
          <div className="flex items-center gap-3.5">
            <button
              type="button"
              onClick={() => navigate('dashboard')}
              aria-label="Back to Dashboard"
              className="p-2.5 rounded-xl border border-divider bg-content1 hover:bg-content2 text-foreground transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-xs text-zinc-400 mb-0.5">
                <FileText className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate max-w-[260px] sm:max-w-md">{analysis.fileName}</span>
              </div>
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
                ATS Evaluation Report
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 no-print">
            <span className="px-3 py-1.5 rounded-full border border-divider bg-content1 text-xs font-medium text-zinc-300">
              {analysis.providerUsed.toUpperCase()} · <span className="font-mono text-[11px] text-zinc-400">{analysis.modelUsed}</span>
            </span>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary/15 hover:bg-primary/25 border border-primary/25 text-primary text-xs sm:text-sm font-semibold active:scale-[0.97] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <Download className="w-4 h-4" />
              <span>Export PDF</span>
            </button>
          </div>
        </div>

        {/* Top Score Summary Card */}
        <div className="heroui-card p-6 sm:p-8 grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {/* Circular Progress Gauge */}
          <div className="flex flex-col items-center justify-center">
            <div className="relative w-36 h-36 flex items-center justify-center">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 144 144" aria-hidden="true">
                <circle
                  cx="72"
                  cy="72"
                  r={radius}
                  stroke="rgba(255, 255, 255, 0.08)"
                  strokeWidth={strokeWidth}
                  fill="transparent"
                />
                <circle
                  cx="72"
                  cy="72"
                  r={radius}
                  stroke={scoreTone.hex}
                  strokeWidth={strokeWidth}
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  strokeLinecap="round"
                  fill="transparent"
                  className="transition-all duration-700 ease-out"
                />
              </svg>
              <div className="absolute text-center">
                <span className={`text-3xl sm:text-4xl font-bold tabular-nums tracking-tight ${scoreTone.text}`}>
                  {score}%
                </span>
                <span className="block text-[11px] font-medium text-zinc-400 mt-0.5">
                  ATS Match
                </span>
              </div>
            </div>
          </div>

          {/* Metrics & Classification */}
          <div className="md:col-span-2 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-content2/40 border border-divider">
                <span className="text-xs font-medium text-zinc-400 block mb-2">
                  Estimated Shortlist Odds
                </span>
                <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-semibold ${scoreTone.chip}`}>
                  <Award className="w-4 h-4 shrink-0" />
                  <span>{analysis.shortlistProbability}</span>
                </div>
              </div>

              {quantifiableImpactScore > 0 && (
                <div className="p-4 rounded-xl bg-content2/40 border border-divider">
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="font-medium text-zinc-400">Quantifiable Impact</span>
                    <span className={`font-semibold tabular-nums ${impactTone.text}`}>
                      {quantifiableImpactScore}%
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-content3 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${impactTone.bar}`}
                      style={{ width: `${Math.min(100, Math.max(0, quantifiableImpactScore))}%` }}
                    />
                  </div>
                </div>
              )}
            </div>

            <div>
              <h2 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-1.5">
                Evaluation Summary
              </h2>
              <p className="text-zinc-300 text-sm leading-relaxed">
                {score >= 80
                  ? 'Strong ATS alignment. Structure, keywords, and quantifiable achievements show high compatibility with the target role.'
                  : score >= 50
                  ? 'Moderate ATS alignment. Core skills are present, but targeted keyword additions and structural refinements are recommended.'
                  : 'Significant alignment gaps detected. Review the missing keywords, red flags, and structural recommendations below before applying.'}
              </p>
            </div>
          </div>
        </div>

        {/* Red Flags Alert */}
        {redFlags.length > 0 && (
          <div
            role="alert"
            className="rounded-2xl border border-danger/25 bg-danger/10 p-5 space-y-2.5"
          >
            <div className="font-semibold flex items-center gap-2 text-danger text-sm">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>Critical ATS Red Flags</span>
            </div>
            <ul className="list-disc pl-5 space-y-1.5 text-zinc-200 text-sm">
              {redFlags.map((flag, idx) => (
                <li key={idx} className="leading-relaxed">{flag}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Strengths & Weaknesses */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="heroui-card p-6 border-t-2 border-t-success">
            <h2 className="text-base font-semibold text-foreground mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-success" />
              Core Strengths
            </h2>
            {strengths.length === 0 ? (
              <p className="text-zinc-500 text-sm">No strengths recorded.</p>
            ) : (
              <ul className="space-y-3">
                {strengths.map((str, idx) => (
                  <li key={idx} className="flex gap-2.5 text-sm leading-relaxed text-zinc-300">
                    <CheckCircle2 className="w-4 h-4 text-success shrink-0 mt-0.5" />
                    <span>{str}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="heroui-card p-6 border-t-2 border-t-danger">
            <h2 className="text-base font-semibold text-foreground mb-4 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-danger" />
              Areas for Improvement
            </h2>
            {weaknesses.length === 0 ? (
              <p className="text-zinc-500 text-sm">No critical weaknesses detected.</p>
            ) : (
              <ul className="space-y-3">
                {weaknesses.map((weak, idx) => (
                  <li key={idx} className="flex gap-2.5 text-sm leading-relaxed text-zinc-300">
                    <XCircle className="w-4 h-4 text-danger shrink-0 mt-0.5" />
                    <span>{weak}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Missing Industry Keywords */}
        <div className="heroui-card p-6">
          <div className="mb-4">
            <h2 className="text-base font-semibold text-foreground flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-primary" />
              Missing Industry Keywords
            </h2>
            <p className="text-xs text-zinc-400 mt-1">
              Incorporate relevant terms naturally into your experience and skills sections.
            </p>
          </div>

          {missingKeywords.length === 0 ? (
            <div className="p-5 border border-dashed border-divider rounded-xl bg-content2/20 text-sm text-center text-zinc-400">
              No missing keywords detected. Your keyword coverage looks strong.
            </div>
          ) : (
            <div className="flex flex-wrap gap-2">
              {missingKeywords.map((word, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1.5 rounded-full border border-primary/25 bg-primary/10 text-primary text-xs font-medium"
                >
                  {word}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Structural Improvements Checklist */}
        <div className="heroui-card p-6">
          <div className="mb-4">
            <h2 className="text-base font-semibold text-foreground flex items-center gap-2">
              <ListChecks className="w-5 h-5 text-warning" />
              Structural Recommendations
            </h2>
            <p className="text-xs text-zinc-400 mt-1">
              Actionable formatting and clarity improvements for better ATS parsing.
            </p>
          </div>

          {structuralImprovements.length === 0 ? (
            <p className="text-zinc-500 text-sm">No structural changes recommended.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {structuralImprovements.map((imp, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl border border-divider bg-content2/30 flex gap-3 items-start"
                >
                  <span className="w-6 h-6 rounded-lg bg-warning/15 border border-warning/25 text-warning shrink-0 text-xs font-semibold tabular-nums flex items-center justify-center">
                    {idx + 1}
                  </span>
                  <p className="text-zinc-300 text-sm leading-relaxed">
                    {imp}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Job Description Log */}
        {analysis.targetJobDescription && (
          <div className="heroui-card p-6">
            <h2 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-3">
              Target Job Description Used
            </h2>
            <div className="p-4 bg-content2/40 rounded-xl border border-divider text-xs text-zinc-400 max-h-40 overflow-y-auto whitespace-pre-wrap leading-relaxed">
              {analysis.targetJobDescription}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResultsView;
