import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Award, Check, Edit3, ExternalLink, Plus, RotateCcw, ShieldCheck } from 'lucide-react';
import {
  AchievementEntry,
  CertificateEntry,
  INITIAL_ACHIEVEMENTS,
  INITIAL_CERTIFICATES,
  INITIAL_JOURNEY,
  JourneyMilestone,
} from '../data/portfolioData';

export default function AchievementsCertificatesJourneySection() {
  const [achievements, setAchievements] = useState<AchievementEntry[]>(INITIAL_ACHIEVEMENTS);
  const [certificates, setCertificates] = useState<CertificateEntry[]>(INITIAL_CERTIFICATES);
  const [journey, setJourney] = useState<JourneyMilestone[]>(INITIAL_JOURNEY);

  const [addingAchievement, setAddingAchievement] = useState(false);
  const [newAchTitle, setNewAchTitle] = useState('');
  const [newAchContext, setNewAchContext] = useState('');
  const [newAchDetail, setNewAchDetail] = useState('');

  const [editingCertId, setEditingCertId] = useState<string | null>(null);
  const [certDraft, setCertDraft] = useState<Partial<CertificateEntry>>({});

  const [editingMilestoneId, setEditingMilestoneId] = useState<string | null>(null);
  const [milestoneDraft, setMilestoneDraft] = useState<Partial<JourneyMilestone>>({});

  useEffect(() => {
    try {
      const savedAch = localStorage.getItem('nx_achievements');
      if (savedAch) setAchievements(JSON.parse(savedAch));
      const savedCerts = localStorage.getItem('nx_certificates');
      if (savedCerts) setCertificates(JSON.parse(savedCerts));
      const savedJourney = localStorage.getItem('nx_journey');
      if (savedJourney) setJourney(JSON.parse(savedJourney));
    } catch {
      // ignore storage errors
    }
  }, []);

  const saveAchievements = (next: AchievementEntry[]) => {
    setAchievements(next);
    try {
      localStorage.setItem('nx_achievements', JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const saveCertificates = (next: CertificateEntry[]) => {
    setCertificates(next);
    try {
      localStorage.setItem('nx_certificates', JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const saveJourney = (next: JourneyMilestone[]) => {
    setJourney(next);
    try {
      localStorage.setItem('nx_journey', JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const handleAddAchievement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAchTitle.trim() || !newAchDetail.trim()) return;
    const entry: AchievementEntry = {
      id: `ach-${Date.now()}`,
      title: newAchTitle.trim(),
      context: newAchContext.trim() || 'User-Added Verified Entry',
      detail: newAchDetail.trim(),
      category: 'Academic',
    };
    saveAchievements([...achievements, entry]);
    setNewAchTitle('');
    setNewAchContext('');
    setNewAchDetail('');
    setAddingAchievement(false);
  };

  const handleSaveCert = (id: string) => {
    const next = certificates.map((c) =>
      c.id === id
        ? {
            ...c,
            title: certDraft.title?.trim() || c.title,
            issueDate: certDraft.issueDate?.trim() || c.issueDate,
            verificationUrl: certDraft.verificationUrl?.trim() ?? c.verificationUrl,
            isPlaceholder: false,
          }
        : c
    );
    saveCertificates(next);
    setEditingCertId(null);
  };

  const handleSaveMilestone = (id: string) => {
    const next = journey.map((m) =>
      m.id === id
        ? {
            ...m,
            dateLabel: milestoneDraft.dateLabel?.trim() || m.dateLabel,
            summary: milestoneDraft.summary?.trim() || m.summary,
          }
        : m
    );
    saveJourney(next);
    setEditingMilestoneId(null);
  };

  return (
    <div className="relative z-10 mx-auto max-w-7xl space-y-24 px-4 py-16 sm:px-6 lg:px-8">
      {/* ACHIEVEMENTS */}
      <section id="achievements" aria-labelledby="achievements-heading">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="font-mono-tech text-xs text-[var(--nx-cyan)]">Verified Milestones</p>
            <h2
              id="achievements-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--nx-text)] sm:text-4xl"
            >
              Achievements
            </h2>
            <p className="mt-2 text-sm text-[var(--nx-muted)]">
              Confirmed academic and project accomplishments with editable entries for future awards.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setAddingAchievement((prev) => !prev)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[var(--nx-border)] bg-[var(--nx-surface)] px-3.5 py-2 text-xs font-medium text-[var(--nx-text)] hover:border-[var(--nx-cyan)]"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>{addingAchievement ? 'Cancel' : 'Add Entry'}</span>
            </button>
          </div>
        </div>

        {addingAchievement && (
          <form
            onSubmit={handleAddAchievement}
            className="mt-6 rounded-2xl nx-glass p-6 space-y-4"
          >
            <p className="text-sm font-semibold text-[var(--nx-text)]">
              Add Confirmed Achievement (Saved Locally)
            </p>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <input
                type="text"
                required
                placeholder="Achievement title"
                value={newAchTitle}
                onChange={(e) => setNewAchTitle(e.target.value)}
                className="rounded-lg border border-[var(--nx-border)] bg-[var(--nx-bg)] px-3.5 py-2.5 text-sm text-[var(--nx-text)] focus:border-[var(--nx-cyan)] focus:outline-none"
              />
              <input
                type="text"
                placeholder="Context / Institution / Event"
                value={newAchContext}
                onChange={(e) => setNewAchContext(e.target.value)}
                className="rounded-lg border border-[var(--nx-border)] bg-[var(--nx-bg)] px-3.5 py-2.5 text-sm text-[var(--nx-text)] focus:border-[var(--nx-cyan)] focus:outline-none"
              />
            </div>
            <textarea
              required
              rows={2}
              placeholder="Factual description..."
              value={newAchDetail}
              onChange={(e) => setNewAchDetail(e.target.value)}
              className="w-full rounded-lg border border-[var(--nx-border)] bg-[var(--nx-bg)] px-3.5 py-2.5 text-sm text-[var(--nx-text)] focus:border-[var(--nx-cyan)] focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1D4ED8]"
            >
              Save Achievement
            </button>
          </form>
        )}

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {achievements.map((ach, idx) => (
            <motion.div
              key={ach.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.3, delay: idx * 0.04 }}
              className="rounded-2xl nx-glass p-6"
            >
              <div className="flex items-center justify-between text-xs text-[var(--nx-muted)]">
                <span className="font-mono-tech text-[var(--nx-cyan)]">{ach.category}</span>
                <Award className="h-4 w-4 text-[var(--nx-violet)]" />
              </div>
              <h3 className="mt-3 font-display text-lg font-bold text-[var(--nx-text)]">
                {ach.title}
              </h3>
              <p className="mt-1 text-xs text-[var(--nx-muted)]">{ach.context}</p>
              <p className="mt-3 text-sm leading-relaxed text-[var(--nx-muted)]">{ach.detail}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CERTIFICATES */}
      <section id="certificates" aria-labelledby="certificates-heading">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="font-mono-tech text-xs text-[var(--nx-violet)]">Credentials & Training</p>
            <h2
              id="certificates-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--nx-text)] sm:text-4xl"
            >
              Certificates
            </h2>
            <p className="mt-2 text-sm text-[var(--nx-muted)]">
              Confirmed issuers: C and C++, Adobe, Bajaj, NASSCOM, LinkedIn Learning, and Cisco.
              Exact titles, dates, and verification links use editable placeholders until supplied.
            </p>
          </div>

          <button
            type="button"
            onClick={() => saveCertificates(INITIAL_CERTIFICATES)}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[var(--nx-border)] px-3.5 py-2 text-xs font-medium text-[var(--nx-muted)] hover:text-[var(--nx-text)]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset Placeholders</span>
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {certificates.map((cert) => {
            const isEditing = editingCertId === cert.id;
            return (
              <div
                key={cert.id}
                className="flex flex-col justify-between rounded-2xl nx-glass p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tech text-xs font-medium text-[var(--nx-cyan)]">
                      {cert.issuer}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        if (isEditing) {
                          setEditingCertId(null);
                        } else {
                          setEditingCertId(cert.id);
                          setCertDraft(cert);
                        }
                      }}
                      aria-label={`Edit ${cert.issuer} certificate details`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--nx-border)] text-[var(--nx-muted)] hover:text-[var(--nx-cyan)]"
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  {/* Certificate Image Placeholder */}
                  <div className="mt-4 flex h-28 flex-col items-center justify-center rounded-xl border border-dashed border-[var(--nx-border)] bg-[var(--nx-bg)] px-4 text-center">
                    <ShieldCheck className="h-5 w-5 text-[var(--nx-violet)]" />
                    <p className="mt-1.5 text-xs text-[var(--nx-muted)]">
                      {cert.imagePlaceholderLabel}
                    </p>
                  </div>

                  {isEditing ? (
                    <div className="mt-4 space-y-2.5">
                      <input
                        type="text"
                        value={certDraft.title ?? ''}
                        onChange={(e) => setCertDraft((d) => ({ ...d, title: e.target.value }))}
                        placeholder="Exact certificate title"
                        className="w-full rounded-lg border border-[var(--nx-border)] bg-[var(--nx-bg)] px-3 py-2 text-xs text-[var(--nx-text)]"
                      />
                      <input
                        type="text"
                        value={certDraft.issueDate ?? ''}
                        onChange={(e) => setCertDraft((d) => ({ ...d, issueDate: e.target.value }))}
                        placeholder="Issue date (e.g. Month Year)"
                        className="w-full rounded-lg border border-[var(--nx-border)] bg-[var(--nx-bg)] px-3 py-2 text-xs text-[var(--nx-text)]"
                      />
                      <input
                        type="url"
                        value={certDraft.verificationUrl ?? ''}
                        onChange={(e) =>
                          setCertDraft((d) => ({ ...d, verificationUrl: e.target.value }))
                        }
                        placeholder="Verification URL (https://...)"
                        className="w-full rounded-lg border border-[var(--nx-border)] bg-[var(--nx-bg)] px-3 py-2 text-xs text-[var(--nx-text)]"
                      />
                      <button
                        type="button"
                        onClick={() => handleSaveCert(cert.id)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] px-3 py-1.5 text-xs font-semibold text-white"
                      >
                        <Check className="h-3.5 w-3.5" />
                        <span>Save</span>
                      </button>
                    </div>
                  ) : (
                    <div className="mt-4">
                      <h3 className="font-display text-base font-semibold text-[var(--nx-text)]">
                        {cert.title}
                      </h3>
                      <p className="mt-1 font-mono-tech text-xs text-[var(--nx-muted)]">
                        Issued: {cert.issueDate}
                      </p>
                    </div>
                  )}
                </div>

                <div className="mt-4 border-t border-[var(--nx-border)] pt-3 text-xs">
                  {cert.verificationUrl ? (
                    <a
                      href={cert.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-[var(--nx-cyan)] hover:underline"
                    >
                      <span>Verify Credential</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <span className="text-[var(--nx-muted)]">
                      [Placeholder: Verification link pending]
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* TECHNICAL JOURNEY */}
      <section id="journey" aria-labelledby="journey-heading">
        <div className="max-w-2xl">
          <p className="font-mono-tech text-xs text-[var(--nx-cyan)]">Growth Trajectory</p>
          <h2
            id="journey-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--nx-text)] sm:text-4xl"
          >
            Technical Journey
          </h2>
          <p className="mt-2 text-sm text-[var(--nx-muted)]">
            Interactive milestone log tracking engineering foundations without fabricated
            completion dates. Click the edit button on any milestone to update dates or notes.
          </p>
        </div>

        <div className="mt-8 space-y-4">
          {journey.map((item) => {
            const isEditing = editingMilestoneId === item.id;
            return (
              <div
                key={item.id}
                className="rounded-2xl nx-glass p-5 sm:p-6"
              >
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--nx-muted)]">
                    <span className="font-mono-tech font-semibold text-[var(--nx-cyan)]">
                      {item.stage}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{item.status}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-tech">{item.dateLabel}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      if (isEditing) {
                        setEditingMilestoneId(null);
                      } else {
                        setEditingMilestoneId(item.id);
                        setMilestoneDraft(item);
                      }
                    }}
                    className="inline-flex items-center gap-1 self-start text-xs font-medium text-[var(--nx-muted)] hover:text-[var(--nx-cyan)] sm:self-auto"
                  >
                    <Edit3 className="h-3.5 w-3.5" />
                    <span>{isEditing ? 'Cancel' : 'Edit Milestone'}</span>
                  </button>
                </div>

                {isEditing ? (
                  <div className="mt-4 space-y-3">
                    <input
                      type="text"
                      value={milestoneDraft.dateLabel ?? ''}
                      onChange={(e) =>
                        setMilestoneDraft((d) => ({ ...d, dateLabel: e.target.value }))
                      }
                      placeholder="Milestone date (e.g. Semester 3)"
                      className="w-full rounded-lg border border-[var(--nx-border)] bg-[var(--nx-bg)] px-3 py-2 text-xs text-[var(--nx-text)] sm:max-w-xs"
                    />
                    <textarea
                      rows={2}
                      value={milestoneDraft.summary ?? ''}
                      onChange={(e) =>
                        setMilestoneDraft((d) => ({ ...d, summary: e.target.value }))
                      }
                      className="w-full rounded-lg border border-[var(--nx-border)] bg-[var(--nx-bg)] px-3 py-2 text-sm text-[var(--nx-text)]"
                    />
                    <button
                      type="button"
                      onClick={() => handleSaveMilestone(item.id)}
                      className="rounded-lg bg-[#2563EB] px-3.5 py-1.5 text-xs font-semibold text-white"
                    >
                      Save Milestone
                    </button>
                  </div>
                ) : (
                  <>
                    <h3 className="mt-2 font-display text-lg font-bold text-[var(--nx-text)]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--nx-muted)]">
                      {item.summary}
                    </p>
                    <p className="mt-3 font-mono-tech text-xs text-[var(--nx-muted)]">
                      {item.tags.join(' · ')}
                    </p>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
