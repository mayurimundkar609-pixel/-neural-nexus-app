import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { PROFILE } from './data/portfolioData';
import NeuralBackground from './components/NeuralBackground';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutAndEducationSection from './components/AboutAndEducationSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import AchievementsCertificatesJourneySection from './components/AchievementsCertificatesJourneySection';
import GitHubAndProfilesSection from './components/GitHubAndProfilesSection';
import BlogSection from './components/BlogSection';
import ResumeSection from './components/ResumeSection';
import ContactSection from './components/ContactSection';
import NexaAssistant from './components/NexaAssistant';
import AnalyticsConsentBanner from './components/AnalyticsConsentBanner';

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem('neural-nexus-theme') !== 'light';
    } catch {
      return true;
    }
  });

  const [analyticsConsent, setAnalyticsConsent] = useState<'pending' | 'accepted' | 'declined'>(
    () => {
      try {
        const stored = localStorage.getItem('nx_analytics_consent');
        if (stored === 'accepted' || stored === 'declined') return stored;
      } catch {
        // ignore
      }
      return 'pending';
    }
  );
  const [consentedVisits, setConsentedVisits] = useState<number | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('neural-nexus-theme', isDark ? 'dark' : 'light');
    } catch {
      // ignore
    }
  }, [isDark]);

  useEffect(() => {
    if (analyticsConsent === 'accepted') {
      fetch('/api/analytics', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'session' }),
      })
        .then((r) => r.json())
        .then((data) => {
          if (typeof data?.summary?.consentedSessions === 'number') {
            setConsentedVisits(data.summary.consentedSessions);
          }
        })
        .catch(() => {});
    } else {
      fetch('/api/analytics/summary')
        .then((r) => r.json())
        .then((data) => {
          if (typeof data?.consentedSessions === 'number') {
            setConsentedVisits(data.consentedSessions);
          }
        })
        .catch(() => {});
    }
  }, [analyticsConsent]);

  const handleNavigate = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    if (analyticsConsent === 'accepted') {
      fetch('/api/analytics', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'section', target: sectionId }),
      }).catch(() => {});
    }
  };

  const handleAcceptAnalytics = () => {
    setAnalyticsConsent('accepted');
    try {
      localStorage.setItem('nx_analytics_consent', 'accepted');
    } catch {
      // ignore
    }
  };

  const handleDeclineAnalytics = () => {
    setAnalyticsConsent('declined');
    try {
      localStorage.setItem('nx_analytics_consent', 'declined');
    } catch {
      // ignore
    }
  };

  return (
    <div className="relative min-h-screen bg-[var(--nx-bg)] text-[var(--nx-text)] nx-grid-bg">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-[#2563EB] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <NeuralBackground isDark={isDark} />

      <Navbar
        isDark={isDark}
        onToggleTheme={() => setIsDark((d) => !d)}
        onNavigate={handleNavigate}
      />

      <main id="main-content">
        <HeroSection
          isDark={isDark}
          onToggleTheme={() => setIsDark((d) => !d)}
          onNavigate={handleNavigate}
        />
        <AboutAndEducationSection />
        <SkillsSection />
        <ProjectsSection />
        <AchievementsCertificatesJourneySection />
        <GitHubAndProfilesSection />
        <BlogSection />
        <ResumeSection />
        <ContactSection />
      </main>

      {/* Clean Editorial Footer */}
      <footer className="relative z-10 border-t border-[var(--nx-border)] bg-[var(--nx-surface)]/80 py-10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div>
            <p className="font-display text-base font-bold text-[var(--nx-text)]">
              {PROFILE.brand}
            </p>
            <p className="mt-1 text-xs text-[var(--nx-muted)]">
              {PROFILE.name} · {PROFILE.role} · {PROFILE.location}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs text-[var(--nx-muted)]">
            <button
              type="button"
              onClick={() => setIsDark((d) => !d)}
              className="inline-flex items-center gap-1.5 hover:text-[var(--nx-cyan)]"
            >
              {isDark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
              <span>{isDark ? 'Light Mode' : 'Dark Mode'}</span>
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={
                analyticsConsent === 'accepted' ? handleDeclineAnalytics : handleAcceptAnalytics
              }
              className="hover:text-[var(--nx-cyan)]"
            >
              Analytics: {analyticsConsent === 'accepted' ? 'Opted In' : 'Opted Out'}
              {consentedVisits !== null ? ` (${consentedVisits} sessions)` : ''}
            </button>
            <span aria-hidden="true">·</span>
            <a href={`mailto:${PROFILE.email}`} className="hover:text-[var(--nx-cyan)]">
              {PROFILE.email}
            </a>
          </div>
        </div>
      </footer>

      <NexaAssistant />
      <AnalyticsConsentBanner
        consent={analyticsConsent}
        onAccept={handleAcceptAnalytics}
        onDecline={handleDeclineAnalytics}
      />
    </div>
  );
}
