import { useRef, useState } from 'react';
import { Download, FileText, Printer, Trash2, Upload } from 'lucide-react';
import { INITIAL_CERTIFICATES, PROFILE, PROJECTS, SKILL_NODES } from '../data/portfolioData';

export default function ResumeSection() {
  const [uploadedPdfUrl, setUploadedPdfUrl] = useState<string | null>(null);
  const [uploadedFileName, setUploadedFileName] = useState<string>('');
  const [uploadError, setUploadError] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUploadError('');
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.type !== 'application/pdf') {
      setUploadError('Please select a valid PDF file (.pdf).');
      return;
    }
    if (uploadedPdfUrl) {
      URL.revokeObjectURL(uploadedPdfUrl);
    }
    const url = URL.createObjectURL(file);
    setUploadedPdfUrl(url);
    setUploadedFileName(file.name);
  };

  const handleClearPdf = () => {
    if (uploadedPdfUrl) URL.revokeObjectURL(uploadedPdfUrl);
    setUploadedPdfUrl(null);
    setUploadedFileName('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleDownload = () => {
    if (uploadedPdfUrl) {
      const link = document.createElement('a');
      link.href = uploadedPdfUrl;
      link.download = uploadedFileName || 'Mayuri_Mundkar_Resume.pdf';
      link.click();
      return;
    }
    // Trigger browser print dialog ("Save as PDF") when no external PDF is uploaded
    window.print();
  };

  return (
    <section
      id="resume"
      aria-labelledby="resume-heading"
      className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <p className="font-mono-tech text-xs text-[var(--nx-cyan)]">Curriculum Vitae</p>
          <h2
            id="resume-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--nx-text)] sm:text-4xl"
          >
            Resume Viewer
          </h2>
          <p className="mt-2 text-sm text-[var(--nx-muted)]">
            Preview an uploaded resume PDF or print/save the factual academic summary below.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 no-print">
          <input
            ref={fileInputRef}
            type="file"
            accept="application/pdf"
            onChange={handleFileChange}
            className="hidden"
            id="resume-pdf-upload"
          />
          <label
            htmlFor="resume-pdf-upload"
            className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-lg border border-[var(--nx-border)] bg-[var(--nx-surface)] px-4 py-2 text-xs font-medium text-[var(--nx-text)] hover:border-[var(--nx-cyan)]"
          >
            <Upload className="h-4 w-4" />
            <span>{uploadedPdfUrl ? 'Replace PDF' : 'Upload PDF'}</span>
          </label>

          {uploadedPdfUrl && (
            <button
              type="button"
              onClick={handleClearPdf}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[var(--nx-border)] px-3.5 py-2 text-xs font-medium text-[var(--nx-muted)] hover:text-[var(--nx-text)]"
            >
              <Trash2 className="h-4 w-4" />
              <span>Remove</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1D4ED8]"
          >
            <Download className="h-4 w-4" />
            <span>{uploadedPdfUrl ? 'Download PDF' : 'Save Factual Resume PDF'}</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[var(--nx-border)] bg-[var(--nx-surface)] px-4 py-2 text-xs font-medium text-[var(--nx-text)] hover:border-[var(--nx-cyan)]"
          >
            <Printer className="h-4 w-4" />
            <span>Print</span>
          </button>
        </div>
      </div>

      {uploadError && (
        <p className="mt-3 text-xs font-medium text-rose-400">{uploadError}</p>
      )}

      <div className="mt-8 rounded-2xl nx-glass p-6 sm:p-8 print-only-resume">
        {uploadedPdfUrl ? (
          <div>
            <div className="mb-4 flex items-center justify-between text-xs text-[var(--nx-muted)]">
              <span>Uploaded Document: {uploadedFileName}</span>
              <span>PDF Preview</span>
            </div>
            <iframe
              src={uploadedPdfUrl}
              title="Mayuri Mundkar Uploaded Resume PDF"
              className="h-[680px] w-full rounded-xl border border-[var(--nx-border)] bg-white"
            />
          </div>
        ) : (
          <div>
            {/* Clear Placeholder Notice */}
            <div className="mb-8 flex flex-col justify-between gap-4 rounded-xl border border-dashed border-[var(--nx-border)] bg-[var(--nx-bg)] p-5 sm:flex-row sm:items-center no-print">
              <div className="flex items-start gap-3">
                <FileText className="mt-0.5 h-5 w-5 shrink-0 text-[var(--nx-violet)]" />
                <div>
                  <p className="text-sm font-semibold text-[var(--nx-text)]">
                    No External PDF Resume Uploaded Yet
                  </p>
                  <p className="mt-0.5 text-xs text-[var(--nx-muted)]">
                    Upload a PDF file above for native PDF preview, or print/save the verified
                    portfolio summary below.
                  </p>
                </div>
              </div>
            </div>

            {/* Printable Factual Summary Sheet */}
            <div className="space-y-6">
              <div className="border-b border-[var(--nx-border)] pb-5">
                <h3 className="font-display text-2xl font-bold text-[var(--nx-text)]">
                  {PROFILE.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-[var(--nx-cyan)]">
                  {PROFILE.role} · {PROFILE.educationSummary}
                </p>
                <p className="mt-2 text-xs text-[var(--nx-muted)]">
                  {PROFILE.location} · {PROFILE.email} · {PROFILE.githubUrl} · {PROFILE.linkedinUrl}
                </p>
              </div>

              <div>
                <h4 className="font-display text-sm font-semibold text-[var(--nx-text)]">
                  Career Objective
                </h4>
                <p className="mt-1.5 text-sm text-[var(--nx-muted)]">{PROFILE.careerObjective}</p>
              </div>

              <div>
                <h4 className="font-display text-sm font-semibold text-[var(--nx-text)]">
                  Education
                </h4>
                <p className="mt-1.5 text-sm font-medium text-[var(--nx-text)]">
                  {PROFILE.educationSummary} — {PROFILE.college}, {PROFILE.campus}
                </p>
                <p className="mt-0.5 font-mono-tech text-xs text-[var(--nx-cyan)]">
                  CGPA: {PROFILE.cgpa}
                </p>
              </div>

              <div>
                <h4 className="font-display text-sm font-semibold text-[var(--nx-text)]">
                  Skills & Learning Areas
                </h4>
                <p className="mt-1.5 text-sm text-[var(--nx-muted)]">
                  {SKILL_NODES.map((s) => `${s.name} (${s.level})`).join(' · ')}
                </p>
              </div>

              <div>
                <h4 className="font-display text-sm font-semibold text-[var(--nx-text)]">
                  Projects
                </h4>
                <ul className="mt-2 space-y-2 text-sm text-[var(--nx-muted)]">
                  {PROJECTS.map((p) => (
                    <li key={p.id}>
                      <span className="font-medium text-[var(--nx-text)]">{p.title}: </span>
                      <span>{p.shortExplanation}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-display text-sm font-semibold text-[var(--nx-text)]">
                  Certificate Issuers
                </h4>
                <p className="mt-1.5 text-sm text-[var(--nx-muted)]">
                  {INITIAL_CERTIFICATES.map((c) => c.issuer).join(' · ')} (exact titles and
                  verification links pending).
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
