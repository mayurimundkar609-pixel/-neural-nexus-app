import { motion } from 'motion/react';
import { BookOpen, Compass, GraduationCap, Target } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function AboutAndEducationSection() {
  return (
    <div className="relative z-10 mx-auto max-w-7xl space-y-24 px-4 py-16 sm:px-6 lg:px-8">
      {/* ABOUT SECTION */}
      <section id="about" aria-labelledby="about-heading">
        <div className="max-w-2xl">
          <p className="font-mono-tech text-xs text-[var(--nx-cyan)]">Profile & Direction</p>
          <h2
            id="about-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--nx-text)] sm:text-4xl [text-wrap:balance]"
          >
            Engineering with Curiosity and Purpose
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Glassmorphism Profile Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.4 }}
            className="rounded-2xl nx-glass p-6 sm:p-8 lg:col-span-7"
          >
            <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--nx-muted)]">
              <span>{PROFILE.name}</span>
              <span aria-hidden="true">·</span>
              <span>{PROFILE.role}</span>
              <span aria-hidden="true">·</span>
              <span>{PROFILE.location}</span>
            </div>

            <p className="mt-5 text-base leading-relaxed text-[var(--nx-text)]">
              I am a Second-Year B.Tech Computer Engineering student at{' '}
              <span className="font-medium">{PROFILE.college}</span>,{' '}
              {PROFILE.campus}. My academic journey centers on building strong computer science
              foundations—starting from C, C++, and Data Structures & Algorithms while expanding
              into Python, AI/ML fundamentals, IoT systems, and web development.
            </p>

            <p className="mt-4 text-base leading-relaxed text-[var(--nx-muted)]">
              Alongside technical coursework and project prototyping, I enjoy exploring emerging
              technologies and learning Japanese—cultivating discipline, cross-cultural perspective,
              and continuous self-improvement as I work toward becoming an AI Software Engineer.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[var(--nx-border)] pt-6 sm:grid-cols-2">
              <div>
                <div className="flex items-center gap-2 text-sm font-semibold text-[var(--nx-text)]">
                  <Target className="h-4 w-4 text-[var(--nx-cyan)]" />
                  <span>Career Objective</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[var(--nx-muted)]">
                  {PROFILE.careerObjective}
                </p>
              </div>

              <div>
                <div className="flex items-center gap-2 text-sm font-semibold text-[var(--nx-text)]">
                  <Compass className="h-4 w-4 text-[var(--nx-violet)]" />
                  <span>Learning Mindset & Interests</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[var(--nx-muted)]">
                  {PROFILE.interests.join(' · ')}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Personal Technology Focus Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="rounded-2xl nx-glass p-6 sm:p-8 lg:col-span-5"
          >
            <div className="flex items-center gap-2 text-sm font-semibold text-[var(--nx-text)]">
              <BookOpen className="h-4 w-4 text-[var(--nx-cyan)]" />
              <span>Personal Technology Progression</span>
            </div>

            <ol className="mt-6 space-y-6">
              {[
                {
                  phase: '01. Core Programming',
                  detail: 'Developing structured problem-solving habits in C, C++, and Data Structures.',
                },
                {
                  phase: '02. Python & AI Foundations',
                  detail: 'Learning Python as a beginner alongside foundational AI and Machine Learning concepts.',
                },
                {
                  phase: '03. Applied Prototyping',
                  detail: 'Building web simulations and academic studies in smart waste, water quality, traffic, and personal finance guidance.',
                },
                {
                  phase: '04. Future AI Engineering',
                  detail: 'Advancing toward intelligent, reliable software engineering powered by applied AI.',
                },
              ].map((step) => (
                <li key={step.phase} className="border-b border-[var(--nx-border)] pb-4 last:border-none last:pb-0">
                  <p className="font-display text-sm font-semibold text-[var(--nx-text)]">{step.phase}</p>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--nx-muted)]">{step.detail}</p>
                </li>
              ))}
            </ol>
          </motion.div>
        </div>
      </section>

      {/* EDUCATION SECTION */}
      <section id="education" aria-labelledby="education-heading">
        <div className="max-w-2xl">
          <p className="font-mono-tech text-xs text-[var(--nx-violet)]">Academic Background</p>
          <h2
            id="education-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--nx-text)] sm:text-4xl [text-wrap:balance]"
          >
            Education
          </h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.4 }}
          className="mt-8 rounded-2xl nx-glass p-6 sm:p-8"
        >
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[var(--nx-border)] bg-[var(--nx-surface-elevated)] text-[var(--nx-cyan)]">
                <GraduationCap className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs font-medium text-[var(--nx-cyan)]">
                  Undergraduate Degree · Second Year
                </p>
                <h3 className="mt-1 font-display text-xl font-bold text-[var(--nx-text)] sm:text-2xl">
                  B.Tech Computer Engineering
                </h3>
                <p className="mt-1 text-base font-medium text-[var(--nx-text)]">
                  {PROFILE.college}
                </p>
                <p className="mt-1 text-sm text-[var(--nx-muted)]">
                  {PROFILE.campus} · {PROFILE.location}
                </p>
              </div>
            </div>

            <div className="shrink-0 rounded-xl border border-[var(--nx-border)] bg-[var(--nx-bg)] px-5 py-4 text-left md:text-right">
              <p className="text-xs text-[var(--nx-muted)]">Confirmed Academic Score</p>
              <p className="mt-1 font-mono-tech text-3xl font-bold text-[var(--nx-cyan)] tabular-nums">
                {PROFILE.cgpa}
              </p>
              <p className="text-xs text-[var(--nx-muted)]">Cumulative GPA</p>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[var(--nx-border)] pt-6 md:grid-cols-3">
            <div>
              <p className="text-xs text-[var(--nx-muted)]">Academic Year</p>
              <p className="mt-1 text-sm font-semibold text-[var(--nx-text)]">Second Year (Ongoing)</p>
            </div>
            <div>
              <p className="text-xs text-[var(--nx-muted)]">Core Focus Areas</p>
              <p className="mt-1 text-sm font-semibold text-[var(--nx-text)]">
                C, C++, Data Structures, AI/ML & IoT Fundamentals
              </p>
            </div>
            <div>
              <p className="text-xs text-[var(--nx-muted)]">Note on Academic Details</p>
              <p className="mt-1 text-sm text-[var(--nx-muted)]">
                Only confirmed standing and CGPA are displayed; individual semester marks and graduation years are omitted unless supplied.
              </p>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
