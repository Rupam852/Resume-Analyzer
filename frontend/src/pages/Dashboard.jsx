import React, { useState, useEffect, useContext, useRef, useId } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext.jsx';
import {
  Upload,
  FileText,
  AlertCircle,
  Clock,
  BrainCircuit,
  CheckCircle2,
  FileSpreadsheet,
  FileCode,
  Globe,
  Trash2,
  Sparkles,
  ChevronRight,
  Zap
} from 'lucide-react';
import { HistoryListSkeleton } from '../components/Skeletons.jsx';

const Dashboard = () => {
  const { token, getAuthHeaders, API_URL, user, navigate, updateUserCredits } = useContext(AuthContext);

  const dailyCredits = user?.dailyCredits ?? 5;
  const dailyLimit = user?.dailyCreditLimit ?? 5;
  const outOfCredits = dailyCredits <= 0;

  const [activeTab, setActiveTab] = useState('upload');
  const [file, setFile] = useState(null);
  const [rawResumeText, setRawResumeText] = useState('');
  const [portfolioUrl, setPortfolioUrl] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [dragActive, setDragActive] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [history, setHistory] = useState([]);
  const [fetchingHistory, setFetchingHistory] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [activeEngine, setActiveEngine] = useState({ provider: 'gemini', model: 'gemini-3.5-flash' });

  const fileInputRef = useRef(null);
  const rawTextId = useId();
  const portfolioId = useId();
  const jobDescId = useId();
  const uploadTabId = useId();
  const textTabId = useId();
  const linkTabId = useId();

  useEffect(() => {
    const fetchHistoryAndEngine = async () => {
      try {
        const historyRes = await axios.get(`${API_URL}/api/resume/history`, getAuthHeaders());
        setHistory(historyRes.data);
      } catch (err) {
        console.error('Failed to load history:', err);
      } finally {
        setFetchingHistory(false);
      }

      try {
        const healthRes = await axios.get(`${API_URL}/health`);
        setActiveEngine({
          provider: healthRes.data.provider,
          model: healthRes.data.model
        });
      } catch (err) {
        console.error('Failed to load server health/engine info:', err);
      }
    };

    fetchHistoryAndEngine();
  }, [API_URL, token]);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateAndSetFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      validateAndSetFile(e.target.files[0]);
    }
  };

  const validateAndSetFile = (selectedFile) => {
    setError('');
    const allowedTypes = ['application/pdf', 'image/jpeg', 'image/jpg', 'image/png'];

    if (!allowedTypes.includes(selectedFile.type)) {
      setError('Only PDF, JPG, JPEG, and PNG files are supported.');
      setFile(null);
      return;
    }
    if (selectedFile.size > 10 * 1024 * 1024) {
      setError('File size exceeds the 10MB limit.');
      setFile(null);
      return;
    }
    setFile(selectedFile);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (activeTab === 'upload' && !file) {
      setError('Please select or drop a resume PDF or image file to analyze.');
      return;
    }
    if (activeTab === 'text' && !rawResumeText.trim()) {
      setError('Please paste your resume text before running analysis.');
      return;
    }
    if (activeTab === 'link' && !portfolioUrl.trim()) {
      setError('Please enter your portfolio website URL.');
      return;
    }

    setLoading(true);

    const formData = new FormData();
    if (activeTab === 'upload') {
      formData.append('resume', file);
    } else if (activeTab === 'link') {
      formData.append('portfolioUrl', portfolioUrl);
    } else {
      formData.append('rawResumeText', rawResumeText);
    }
    formData.append('jobDescription', jobDescription);

    try {
      const response = await axios.post(
        `${API_URL}/api/resume/analyze`,
        formData,
        {
          headers: {
            ...getAuthHeaders().headers,
            'Content-Type': 'multipart/form-data'
          }
        }
      );
      if (typeof response.data.dailyCredits === 'number') {
        updateUserCredits(response.data.dailyCredits);
      }
      navigate('results', { id: response.data.id });
    } catch (err) {
      console.error('Analysis submission failed:', err);
      setError(
        err.response?.data?.error ||
        'Analysis failed. The server took too long to respond or returned an error.'
      );
      setLoading(false);
    }
  };

  const handleDeleteHistory = (e, item) => {
    e.preventDefault();
    e.stopPropagation();
    setDeleteTarget({ id: item.id, fileName: item.fileName });
  };

  const confirmDeleteHistory = async () => {
    if (!deleteTarget) return;
    setDeleting(true);

    try {
      await axios.delete(`${API_URL}/api/resume/${deleteTarget.id}`, getAuthHeaders());
      setHistory((prev) => prev.filter((item) => item.id !== deleteTarget.id));
      setDeleteTarget(null);
    } catch (err) {
      console.error('Failed to delete history record:', err);
      setError(err.response?.data?.error || 'Failed to delete record.');
      setDeleteTarget(null);
    } finally {
      setDeleting(false);
    }
  };

  const getScoreChipClass = (score) => {
    if (score >= 80) return 'text-success bg-success/15 border-success/25';
    if (score >= 50) return 'text-warning bg-warning/15 border-warning/25';
    return 'text-danger bg-danger/15 border-danger/25';
  };

  const tabs = [
    { key: 'upload', id: uploadTabId, label: 'Upload File', icon: Upload },
    { key: 'text', id: textTabId, label: 'Paste Text', icon: FileCode },
    { key: 'link', id: linkTabId, label: 'Portfolio URL', icon: Globe },
  ];

  return (
    <div className="flex-grow bg-background text-foreground px-4 sm:px-6 lg:px-8 py-8 relative overflow-hidden">
      <div className="heroui-ambient" />

      <div className="max-w-7xl mx-auto relative z-10 space-y-6">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              Resume Analyzer
            </h1>
            <p className="text-sm text-muted mt-1">
              Submit your resume and optionally match it against a target job description.
            </p>
          </div>
          <div
            className={`inline-flex items-center gap-2 self-start sm:self-auto px-3.5 py-2 rounded-full border text-xs font-semibold tabular-nums ${
              dailyCredits === 0
                ? 'bg-danger/15 border-danger/25 text-danger'
                : dailyCredits === 1
                ? 'bg-warning/15 border-warning/25 text-warning'
                : 'bg-primary/12 border-primary/25 text-primary'
            }`}
          >
            <Zap className="w-3.5 h-3.5 shrink-0" />
            <span>
              {dailyCredits} / {dailyLimit} Daily Credits
            </span>
          </div>
        </div>

        {outOfCredits && (
          <div
            role="alert"
            className="p-4 rounded-2xl border border-danger/30 bg-danger/10 text-danger text-xs sm:text-sm flex items-start gap-2.5"
          >
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>
              You have used all {dailyLimit} daily scan credits. Your credits will automatically reset tomorrow.
            </span>
          </div>
        )}

        {/* Main 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          {/* Left Column: Analyzer Card */}
          <div className="lg:col-span-2 heroui-card p-6 sm:p-7">
            {/* HeroUI Segmented Tabs */}
            <div
              role="tablist"
              aria-label="Resume input method"
              className="grid grid-cols-1 min-[420px]:grid-cols-3 gap-1 p-1 bg-content2/70 border border-divider rounded-xl mb-6"
            >
              {tabs.map(({ key, id, label, icon: Icon }) => {
                const selected = activeTab === key;
                return (
                  <button
                    key={key}
                    id={id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => {
                      setActiveTab(key);
                      setError('');
                    }}
                    className={`relative py-2 px-3 rounded-lg text-xs sm:text-sm font-medium transition-all cursor-pointer flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                      selected
                        ? 'bg-content1 text-foreground shadow-sm border border-divider'
                        : 'text-muted hover:text-foreground border border-transparent'
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${selected ? 'text-primary' : ''}`} />
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>

            {error && (
              <div
                role="alert"
                className="mb-6 p-3.5 rounded-xl border border-danger/30 bg-danger/10 text-danger text-xs sm:text-sm flex items-start gap-2.5"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Tab Panel 1: File Upload */}
              <div role="tabpanel" aria-labelledby={uploadTabId} hidden={activeTab !== 'upload'}>
                <div className="space-y-2">
                  <span className="block text-xs font-medium text-subtle">
                    1. Resume File (PDF, JPG, PNG — Max 10MB)
                  </span>

                  <div
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        fileInputRef.current?.click();
                      }
                    }}
                    onDragEnter={handleDrag}
                    onDragOver={handleDrag}
                    onDragLeave={handleDrag}
                    onDrop={handleDrop}
                    onClick={() => fileInputRef.current?.click()}
                    className={`border-2 border-dashed p-6 sm:p-9 rounded-xl flex flex-col items-center justify-center cursor-pointer transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                      dragActive
                        ? 'border-primary bg-primary/10'
                        : 'border-divider bg-content2/30 hover:border-content4 hover:bg-content2/50'
                    }`}
                  >
                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={handleFileChange}
                      accept=".pdf,.jpg,.jpeg,.png"
                      className="hidden"
                    />

                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-3.5 transition-colors ${
                      dragActive || file ? 'bg-primary/15 text-primary' : 'bg-content2 text-muted'
                    }`}>
                      <Upload className="w-6 h-6" />
                    </div>

                    {file ? (
                      <div className="text-center max-w-full">
                        <p className="text-primary font-semibold text-sm flex items-center justify-center gap-1.5 break-all">
                          <FileText className="w-4 h-4 shrink-0" />
                          <span>{file.name}</span>
                        </p>
                        <p className="text-xs text-muted mt-1">
                          {(file.size / (1024 * 1024)).toFixed(2)} MB · Ready to analyze
                        </p>
                      </div>
                    ) : (
                      <div className="text-center">
                        <p className="text-sm font-medium text-foreground">
                          Drag and drop your resume here, or click to browse
                        </p>
                        <p className="text-xs text-muted mt-1">
                          Supports text-based PDFs and high-resolution images
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Tab Panel 2: Raw Text */}
              <div role="tabpanel" aria-labelledby={textTabId} hidden={activeTab !== 'text'}>
                <div className="space-y-2">
                  <label htmlFor={rawTextId} className="block text-xs font-medium text-subtle">
                    1. Paste Resume Content
                  </label>
                  <textarea
                    id={rawTextId}
                    value={rawResumeText}
                    onChange={(e) => setRawResumeText(e.target.value)}
                    placeholder="Paste your resume text (contact info, experience, projects, education, skills)..."
                    rows={9}
                    className="w-full bg-content2/40 border border-divider rounded-xl p-4 text-sm text-foreground placeholder-muted focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/25 transition-all resize-y"
                  />
                </div>
              </div>

              {/* Tab Panel 3: Portfolio Link */}
              <div role="tabpanel" aria-labelledby={linkTabId} hidden={activeTab !== 'link'}>
                <div className="space-y-2">
                  <label htmlFor={portfolioId} className="block text-xs font-medium text-subtle">
                    1. Portfolio Website URL
                  </label>
                  <input
                    id={portfolioId}
                    type="url"
                    value={portfolioUrl}
                    onChange={(e) => setPortfolioUrl(e.target.value)}
                    placeholder="https://your-portfolio.com"
                    className="w-full bg-content2/40 border border-divider rounded-xl px-4 py-3 text-sm text-foreground placeholder-muted focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/25 transition-all"
                  />
                  <p className="text-xs text-muted">
                    We will fetch readable bio, project descriptions, and work history from this page.
                  </p>
                </div>
              </div>

              {/* Job Description */}
              <div className="space-y-2">
                <label htmlFor={jobDescId} className="block text-xs font-medium text-subtle">
                  2. Target Job Description <span className="text-muted font-normal">(Optional)</span>
                </label>
                <textarea
                  id={jobDescId}
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                  placeholder="Paste the job description or key requirements to compute a tailored ATS match score..."
                  rows={5}
                  className="w-full bg-content2/40 border border-divider rounded-xl p-4 text-sm text-foreground placeholder-muted focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/25 transition-all resize-y"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading || outOfCredits}
                className="w-full py-3 px-5 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground text-sm font-semibold shadow-sm active:scale-[0.98] transition-all duration-150 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-content1"
              >
                <Sparkles className="w-4 h-4" />
                <span>
                  {outOfCredits
                    ? 'Daily Credit Limit Reached'
                    : loading
                    ? 'Analyzing Resume...'
                    : 'Run ATS Analysis (1 Credit)'}
                </span>
              </button>
            </form>
          </div>

          {/* Right Column: History Card */}
          <div className="heroui-card p-6 flex flex-col">
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-primary" />
                <h2 className="text-base font-semibold text-foreground">Recent Scans</h2>
              </div>
              {history.length > 0 && (
                <span className="px-2 py-0.5 rounded-full bg-content2 text-subtle text-xs font-medium tabular-nums">
                  {history.length}
                </span>
              )}
            </div>
            <p className="text-[11px] text-muted mb-4">
              Keeps your latest 10 scans automatically. Delete any scan anytime.
            </p>

            {fetchingHistory ? (
              <HistoryListSkeleton />
            ) : history.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 px-4 border border-dashed border-divider rounded-xl bg-content2/20 text-center">
                <FileSpreadsheet className="w-8 h-8 text-muted mb-2.5" />
                <p className="text-sm font-medium text-subtle">No scans yet</p>
                <p className="text-xs text-muted mt-1">
                  Your completed resume evaluations will appear here.
                </p>
              </div>
            ) : (
              <div className="space-y-2.5 overflow-y-auto max-h-[520px] pr-1">
                {history.map((item) => (
                  <div
                    key={item.id}
                    className="p-3.5 rounded-xl border border-divider bg-content2/30 hover:bg-content2/60 hover:border-content4 transition-all flex items-center justify-between gap-3 group"
                  >
                    <button
                      type="button"
                      onClick={() => navigate('results', { id: item.id })}
                      className="min-w-0 flex-grow text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg"
                    >
                      <p className="font-medium text-sm text-foreground truncate flex items-center gap-1.5">
                        <span className="truncate">{item.fileName}</span>
                        <ChevronRight className="w-3.5 h-3.5 text-muted opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                      </p>
                      <p className="text-xs text-muted mt-0.5 tabular-nums">
                        {new Date(item.createdAt).toLocaleDateString(undefined, {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric'
                        })}
                      </p>
                    </button>

                    <div className="flex items-center gap-2 shrink-0">
                      <span
                        className={`px-2.5 py-1 rounded-full border text-xs font-semibold tabular-nums ${getScoreChipClass(item.atsScore)}`}
                      >
                        {item.atsScore}%
                      </span>
                      <button
                        type="button"
                        onClick={(e) => handleDeleteHistory(e, item)}
                        aria-label={`Delete ${item.fileName}`}
                        className="p-1.5 rounded-lg text-muted hover:text-danger hover:bg-danger/15 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-danger"
                        title="Delete record"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* HeroUI Processing Modal */}
      {loading && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="analyzing-modal-title"
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div className="heroui-card max-w-md w-full p-7 text-center space-y-5">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-primary/15 border border-primary/25 flex items-center justify-center text-primary">
              <BrainCircuit className="w-7 h-7 animate-pulse" />
            </div>

            <div>
              <h3 id="analyzing-modal-title" className="text-lg font-bold text-foreground">
                Analyzing your resume
              </h3>
              <p className="text-xs text-muted mt-1">
                Evaluating structure, keywords, and quantifiable impact
              </p>
            </div>

            <div className="text-left bg-content2/50 border border-divider rounded-xl p-4 space-y-2.5 text-xs text-subtle">
              <p className="flex items-center gap-2 text-primary font-medium">
                <span className="w-2 h-2 rounded-full bg-primary animate-ping" />
                Extracting resume content &amp; formatting signals...
              </p>
              <p className="text-muted">
                Target role: <span className="text-foreground font-medium">{user?.targetJobRole || 'Software Engineering'}</span>
              </p>
              <p className="text-muted">
                This usually takes 5–15 seconds (up to 45s if the backend is waking up).
              </p>
            </div>
          </div>
        </div>
      )}

      {/* In-App Delete Scan Confirmation Modal */}
      {deleteTarget && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-modal-title"
          onClick={() => !deleting && setDeleteTarget(null)}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="heroui-card max-w-sm w-full p-6 text-center space-y-5"
          >
            <div className="w-12 h-12 mx-auto rounded-2xl bg-danger/15 border border-danger/25 flex items-center justify-center text-danger">
              <Trash2 className="w-5 h-5" />
            </div>

            <div className="space-y-1.5">
              <h3 id="delete-modal-title" className="text-lg font-bold text-foreground">
                Delete this scan?
              </h3>
              <p className="text-xs sm:text-sm text-muted leading-relaxed break-words">
                <span className="font-medium text-foreground">{deleteTarget.fileName}</span> will be permanently removed from your scan history.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <button
                type="button"
                disabled={deleting}
                onClick={() => setDeleteTarget(null)}
                className="py-2.5 px-4 rounded-xl bg-content2 hover:bg-content3 border border-divider text-foreground text-sm font-medium transition-all active:scale-[0.98] cursor-pointer disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={deleting}
                onClick={confirmDeleteHistory}
                className="py-2.5 px-4 rounded-xl bg-danger hover:bg-danger/90 text-danger-foreground text-sm font-semibold transition-all active:scale-[0.98] cursor-pointer disabled:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-danger"
              >
                {deleting ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
