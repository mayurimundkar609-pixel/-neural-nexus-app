import { useMemo, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Mail, MapPin, Send, Shield } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [challengeAnswer, setChallengeAnswer] = useState('');
  const [seed, setSeed] = useState(0);

  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const challenge = useMemo(() => {
    const a = ((seed * 3 + 4) % 9) + 2;
    const b = ((seed * 5 + 3) % 9) + 1;
    return { a, b };
  }, [seed]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMessage(null);
    setSubmitting(true);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          subject,
          message,
          website: honeypot,
          challengeA: challenge.a,
          challengeB: challenge.b,
          challengeAnswer: Number(challengeAnswer),
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setStatusMessage({
          type: 'error',
          text: json.error || 'Could not send message. Please check your entries.',
        });
      } else {
        setStatusMessage({
          type: 'success',
          text: json.message || 'Message received successfully.',
        });
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
        setChallengeAnswer('');
        setSeed((s) => s + 1);
      }
    } catch {
      setStatusMessage({
        type: 'error',
        text: 'Connection error. Please email mayurimundkar609@gmail.com directly.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="max-w-2xl">
        <p className="font-mono-tech text-xs text-[var(--nx-cyan)]">Direct Communication</p>
        <h2
          id="contact-heading"
          className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--nx-text)] sm:text-4xl"
        >
          Contact & Collaboration
        </h2>
        <p className="mt-2 text-sm text-[var(--nx-muted)]">
          Open to academic project collaborations, internship inquiries, and AI software engineering
          opportunities.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Direct Channels */}
        <div className="space-y-6 rounded-2xl nx-glass p-6 sm:p-8 lg:col-span-5">
          <div>
            <p className="text-xs text-[var(--nx-muted)]">Email</p>
            <a
              href={`mailto:${PROFILE.email}`}
              className="mt-1 inline-flex items-center gap-2 text-sm font-semibold text-[var(--nx-cyan)] hover:underline"
            >
              <Mail className="h-4 w-4" />
              <span>{PROFILE.email}</span>
            </a>
          </div>

          <div className="border-t border-[var(--nx-border)] pt-5">
            <p className="text-xs text-[var(--nx-muted)]">Location</p>
            <p className="mt-1 inline-flex items-center gap-2 text-sm font-medium text-[var(--nx-text)]">
              <MapPin className="h-4 w-4 text-[var(--nx-violet)]" />
              <span>{PROFILE.location}</span>
            </p>
          </div>

          <div className="space-y-3 border-t border-[var(--nx-border)] pt-5 text-sm">
            <p className="text-xs text-[var(--nx-muted)]">Verified Profiles</p>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-xl border border-[var(--nx-border)] bg-[var(--nx-bg)] px-4 py-3 text-[var(--nx-text)] hover:border-[var(--nx-cyan)]"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-4 w-4 text-[var(--nx-cyan)]" />
            </a>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-xl border border-[var(--nx-border)] bg-[var(--nx-bg)] px-4 py-3 text-[var(--nx-text)] hover:border-[var(--nx-cyan)]"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-4 w-4 text-[var(--nx-cyan)]" />
            </a>

            <a
              href={PROFILE.existingPortfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-xl border border-[var(--nx-border)] bg-[var(--nx-bg)] px-4 py-3 text-[var(--nx-text)] hover:border-[var(--nx-cyan)]"
            >
              <span>Existing Portfolio Archive</span>
              <ArrowUpRight className="h-4 w-4 text-[var(--nx-cyan)]" />
            </a>
          </div>

          <div className="border-t border-[var(--nx-border)] pt-5 text-xs text-[var(--nx-muted)]">
            <p className="font-semibold text-[var(--nx-text)]">WhatsApp & Additional Channels</p>
            <p className="mt-1">{PROFILE.whatsappPlaceholder}</p>
            <p className="mt-1">[Placeholder: Add X / Discord / Other social links if desired]</p>
          </div>
        </div>

        {/* Validated Contact Form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-2xl nx-glass p-6 sm:p-8 lg:col-span-7"
        >
          {/* Honeypot field hidden from human users */}
          <div className="sr-only" aria-hidden="true">
            <label htmlFor="contact-website">Leave empty</label>
            <input
              id="contact-website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className="block text-xs font-medium text-[var(--nx-text)]">
                Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                minLength={2}
                maxLength={100}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Recruiter or collaborator name"
                className="mt-1.5 w-full rounded-lg border border-[var(--nx-border)] bg-[var(--nx-bg)] px-3.5 py-2.5 text-sm text-[var(--nx-text)] focus:border-[var(--nx-cyan)] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="contact-email" className="block text-xs font-medium text-[var(--nx-text)]">
                Email Address
              </label>
              <input
                id="contact-email"
                type="email"
                required
                maxLength={160}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@organization.com"
                className="mt-1.5 w-full rounded-lg border border-[var(--nx-border)] bg-[var(--nx-bg)] px-3.5 py-2.5 text-sm text-[var(--nx-text)] focus:border-[var(--nx-cyan)] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="contact-subject" className="block text-xs font-medium text-[var(--nx-text)]">
              Subject
            </label>
            <input
              id="contact-subject"
              type="text"
              required
              minLength={3}
              maxLength={160}
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Internship Opportunity / Academic Collaboration"
              className="mt-1.5 w-full rounded-lg border border-[var(--nx-border)] bg-[var(--nx-bg)] px-3.5 py-2.5 text-sm text-[var(--nx-text)] focus:border-[var(--nx-cyan)] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="contact-message" className="block text-xs font-medium text-[var(--nx-text)]">
              Message
            </label>
            <textarea
              id="contact-message"
              required
              minLength={10}
              maxLength={3000}
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write your message..."
              className="mt-1.5 w-full rounded-lg border border-[var(--nx-border)] bg-[var(--nx-bg)] px-3.5 py-2.5 text-sm text-[var(--nx-text)] focus:border-[var(--nx-cyan)] focus:outline-none"
            />
          </div>

          {/* Spam Protection Check */}
          <div className="flex flex-col gap-3 rounded-xl border border-[var(--nx-border)] bg-[var(--nx-bg)] p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2 text-xs text-[var(--nx-muted)]">
              <Shield className="h-4 w-4 text-[var(--nx-cyan)]" />
              <span>
                Spam check: What is{' '}
                <strong className="font-mono-tech text-[var(--nx-text)] tabular-nums">
                  {challenge.a} + {challenge.b}
                </strong>
                ?
              </span>
            </div>
            <input
              type="number"
              required
              aria-label="Human verification sum"
              value={challengeAnswer}
              onChange={(e) => setChallengeAnswer(e.target.value)}
              placeholder="Answer"
              className="w-28 rounded-lg border border-[var(--nx-border)] bg-[var(--nx-surface)] px-3 py-1.5 font-mono-tech text-sm text-[var(--nx-text)] focus:border-[var(--nx-cyan)] focus:outline-none"
            />
          </div>

          {statusMessage && (
            <div
              role="status"
              className={`flex items-center gap-2 rounded-xl border p-3.5 text-xs font-medium ${
                statusMessage.type === 'success'
                  ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400'
                  : 'border-rose-500/40 bg-rose-500/10 text-rose-400'
              }`}
            >
              {statusMessage.type === 'success' && <CheckCircle2 className="h-4 w-4 shrink-0" />}
              <span>{statusMessage.text}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8] disabled:opacity-50"
          >
            <Send className="h-4 w-4" />
            <span>{submitting ? 'Sending...' : 'Send Message'}</span>
          </button>
        </form>
      </div>
    </section>
  );
}
