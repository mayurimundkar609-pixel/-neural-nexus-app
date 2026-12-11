import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDown, ArrowUpRight, FileText, Github, Moon, Sun } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface HeroSectionProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onNavigate: (sectionId: string) => void;
}

export default function HeroSection({ isDark, onToggleTheme, onNavigate }: HeroSectionProps) {
  const [portraitFailed, setPortraitFailed] = useState(false);
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  return (
    <section
      id="home"
      className="relative z-10 mx-auto max-w-7xl px-4 pt-10 pb-16 sm:px-6 lg:px-8 lg:pt-16 lg:pb-20"
    >
      <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Column: Core Identity & Primary Actions */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between lg:col-span-7"
        >
          <div>
            <p className="font-mono-tech text-xs tracking-wide text-[var(--nx-cyan)]">
              {PROFILE.brandTagline} · {PROFILE.location}
            </p>

            <h1 className="mt-4 font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-[var(--nx-text)] [text-wrap:balance]">
              {PROFILE.heroHeadline}
            </h1>

            <p className="mt-3 font-display text-[clamp(1.35rem,2.4vw,2rem)] font-semibold leading-snug text-transparent bg-clip-text bg-gradient-to-r from-[#00F5FF] via-[#2563EB] to-[#8B5CF6] [text-wrap:balance]">
              {PROFILE.heroSubheadline}
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--nx-muted)] sm:text-lg">
              {PROFILE.heroSupporting}
            </p>

            <p className="mt-3 text-sm text-[var(--nx-muted)]">
              {PROFILE.educationSummary} · {PROFILE.college}
            </p>
          </div>

          <div className="mt-8 space-y-5">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('projects')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#1D4ED8] hover:shadow-[0_0_24px_rgba(37,99,235,0.45)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--nx-cyan)]"
              >
                <span>Explore My Projects</span>
                <ArrowDown className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('resume')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--nx-border)] bg-[var(--nx-surface)] px-5 py-2.5 text-sm font-medium text-[var(--nx-text)] transition-colors duration-150 hover:border-[var(--nx-cyan)] hover:text-[var(--nx-cyan)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--nx-cyan)]"
              >
                <FileText className="h-4 w-4" />
                <span>Download Resume</span>
              </button>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--nx-border)] bg-[var(--nx-surface)] px-5 py-2.5 text-sm font-medium text-[var(--nx-text)] transition-colors duration-150 hover:border-[var(--nx-violet)] hover:text-[var(--nx-violet)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--nx-cyan)]"
              >
                <Github className="h-4 w-4" />
                <span>View GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            {/* Subtle Hero Utility Controls */}
            <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-[var(--nx-muted)]">
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={`Switch to ${isDark ? 'light' : 'dark'} theme`}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[var(--nx-border)] bg-[var(--nx-surface)] px-3.5 py-2 text-xs font-medium text-[var(--nx-text)] transition-colors hover:border-[var(--nx-cyan)]"
              >
                {isDark ? (
                  <>
                    <Sun className="h-3.5 w-3.5 text-[#00F5FF]" />
                    <span>Light Theme</span>
                  </>
                ) : (
                  <>
                    <Moon className="h-3.5 w-3.5 text-[#2563EB]" />
                    <span>Dark Theme</span>
                  </>
                )}
              </button>

              <span aria-hidden="true">·</span>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-[var(--nx-muted)] transition-colors hover:text-[var(--nx-cyan)]"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>

              <span aria-hidden="true">·</span>

              <a
                href={PROFILE.existingPortfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-[var(--nx-muted)] transition-colors hover:text-[var(--nx-cyan)]"
              >
                <span>Earlier Portfolio</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Visual Neural Matrix + Profile Placeholder */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: 0.08 }}
          className="lg:col-span-5"
        >
          <div className="relative flex h-full min-h-[360px] flex-col justify-between overflow-hidden rounded-2xl nx-glass p-5 sm:p-6">
            {/* Backdrop Neural Asset */}
            {!heroImgFailed ? (
              <img
                src={PROFILE.heroVisualImage}
                alt="Neural network visual architecture"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgFailed(true)}
                className="absolute inset-0 h-full w-full object-cover opacity-35"
              />
            ) : (
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-br from-[#00F5FF]/10 via-[#10142A] to-[#8B5CF6]/20"
              />
            )}

            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[var(--nx-surface)] via-[var(--nx-surface)]/55 to-transparent"
            />

            {/* Top Profile Portrait Placeholder */}
            <div className="relative z-10 flex items-center gap-4">
              <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl border border-[var(--nx-border)] bg-[var(--nx-surface-elevated)] sm:h-28 sm:w-28">
                {!portraitFailed ? (
                  <img
                    src={PROFILE.portraitImage}
                    alt="Mayuri Mundkar profile image placeholder"
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitFailed(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#00F5FF]/20 to-[#8B5CF6]/25 font-display text-2xl font-bold text-[var(--nx-text)]">
                    MM
                  </div>
                )}
              </div>

              <div className="min-w-0">
                <p className="font-display text-lg font-semibold text-[var(--nx-text)]">
                  {PROFILE.name}
                </p>
                <p className="text-sm text-[var(--nx-cyan)]">{PROFILE.role}</p>
                <p className="mt-1 text-xs text-[var(--nx-muted)]">
                  Profile image placeholder · Swap anytime
                </p>
              </div>
            </div>

            {/* Interactive SVG Engineering Matrix Illustration (non-fabricated) */}
            <div className="relative z-10 mt-6 rounded-xl border border-[var(--nx-border)] bg-[var(--nx-bg)]/80 p-4">
              <div className="flex items-center justify-between text-xs text-[var(--nx-muted)]">
                <span className="font-medium text-[var(--nx-text)]">Learning & Engineering Domains</span>
                <span className="font-mono-tech">B.Tech Year 2</span>
              </div>

              <svg
                viewBox="0 0 360 112"
                className="mt-3 h-24 w-full"
                role="img"
                aria-label="Conceptual connection between programming foundations, AI/ML fundamentals, IoT systems, and software development"
              >
                <defs>
                  <linearGradient id="nxLineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#00F5FF" stopOpacity="0.65" />
                    <stop offset="50%" stopColor="#2563EB" stopOpacity="0.65" />
                    <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.65" />
                  </linearGradient>
                </defs>
                <path
                  d="M 48 56 C 100 20, 130 20, 180 56 C 230 92, 260 92, 312 56"
                  fill="none"
                  stroke="url(#nxLineGrad)"
                  strokeWidth="1.75"
                />
                <path
                  d="M 48 56 C 100 92, 130 92, 180 56 C 230 20, 260 20, 312 56"
                  fill="none"
                  stroke="url(#nxLineGrad)"
                  strokeWidth="1.25"
                  strokeDasharray="4 4"
                />

                {[
                  { cx: 48, cy: 56, label: 'C / C++ / Py', sub: 'Core Code' },
                  { cx: 180, cy: 56, label: 'AI & DSA', sub: 'Intelligence' },
                  { cx: 312, cy: 56, label: 'IoT & Web', sub: 'Solutions' },
                ].map((node) => (
                  <g key={node.label}>
                    <circle
                      cx={node.cx}
                      cy={node.cy}
                      r="14"
                      fill={isDark ? '#10142A' : '#FFFFFF'}
                      stroke="#00F5FF"
                      strokeWidth="1.5"
                    />
                    <circle cx={node.cx} cy={node.cy} r="4" fill="#8B5CF6" />
                    <text
                      x={node.cx}
                      y={node.cy + 30}
                      textAnchor="middle"
                      fill={isDark ? '#F8FAFC' : '#0F172A'}
                      fontSize="11"
                      fontWeight="600"
                    >
                      {node.label}
                    </text>
                    <text
                      x={node.cx}
                      y={node.cy + 44}
                      textAnchor="middle"
                      fill={isDark ? '#94A3B8' : '#475569'}
                      fontSize="9.5"
                    >
                      {node.sub}
                    </text>
                  </g>
                ))}
              </svg>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Full-Width 4-Column Factual Key Anchor Strip */}
      <div className="mt-10 grid grid-cols-1 gap-4 border-y border-[var(--nx-border)] py-6 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-mono-tech text-2xl font-semibold text-[var(--nx-cyan)] tabular-nums">
            {PROFILE.cgpa} CGPA
          </p>
          <p className="mt-1 text-xs text-[var(--nx-muted)]">
            Confirmed Academic Standing · Second Year
          </p>
        </div>
        <div>
          <p className="font-display text-lg font-semibold text-[var(--nx-text)]">
            B.Tech Computer Engineering
          </p>
          <p className="mt-1 text-xs text-[var(--nx-muted)]">
            Dr. D. Y. Patil College of Engineering & Innovation
          </p>
        </div>
        <div>
          <p className="font-mono-tech text-2xl font-semibold text-[var(--nx-text)] tabular-nums">
            4 Projects
          </p>
          <p className="mt-1 text-xs text-[var(--nx-muted)]">
            2 Live Web Demos · 2 Academic Explorations
          </p>
        </div>
        <div>
          <p className="font-mono-tech text-2xl font-semibold text-[var(--nx-violet)] tabular-nums">
            6 Issuers
          </p>
          <p className="mt-1 text-xs text-[var(--nx-muted)]">
            C/C++, Adobe, Bajaj, NASSCOM, LinkedIn, Cisco
          </p>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="mt-8 flex justify-center">
        <button
          type="button"
          onClick={() => onNavigate('about')}
          className="inline-flex min-h-[44px] items-center gap-2 text-xs font-medium text-[var(--nx-muted)] transition-colors hover:text-[var(--nx-cyan)]"
        >
          <span>Scroll to explore profile</span>
          <ArrowDown className="h-3.5 w-3.5" />
        </button>
      </div>
    </section>
  );
}
