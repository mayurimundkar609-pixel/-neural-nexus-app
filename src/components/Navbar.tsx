import { useState } from 'react';
import { ChevronDown, Menu, Moon, Sun, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onNavigate: (sectionId: string) => void;
}

const PRIMARY_NAV = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'journey', label: 'Journey' },
];

const MORE_NAV = [
  { id: 'education', label: 'Education' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'profiles', label: 'GitHub & Profiles' },
  { id: 'blog', label: 'Build Logs' },
  { id: 'resume', label: 'Resume' },
];

export default function Navbar({ isDark, onToggleTheme, onNavigate }: NavbarProps) {
  const [moreOpen, setMoreOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (id: string) => {
    setMoreOpen(false);
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-40 nx-glass border-b border-[var(--nx-border)]">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="font-display text-lg font-bold tracking-tight text-[var(--nx-text)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--nx-cyan)]"
        >
          {PROFILE.brand}
        </a>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[var(--nx-muted)]"
        >
          {PRIMARY_NAV.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(item.id);
              }}
              className="whitespace-nowrap shrink-0 py-1 text-[var(--nx-muted)] transition-colors duration-150 hover:text-[var(--nx-cyan)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--nx-cyan)]"
            >
              {item.label}
            </a>
          ))}

          <div className="relative">
            <button
              type="button"
              onClick={() => setMoreOpen((prev) => !prev)}
              aria-expanded={moreOpen}
              aria-haspopup="menu"
              className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-1 text-[var(--nx-muted)] transition-colors duration-150 hover:text-[var(--nx-cyan)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--nx-cyan)]"
            >
              <span>Sections</span>
              <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-150 ${moreOpen ? 'rotate-180' : ''}`} />
            </button>

            {moreOpen && (
              <div
                role="menu"
                className="absolute right-0 mt-3 w-52 rounded-xl nx-glass p-2 shadow-xl"
              >
                {MORE_NAV.map((item) => (
                  <a
                    key={item.id}
                    role="menuitem"
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(item.id);
                    }}
                    className="block rounded-lg px-3 py-2 text-sm text-[var(--nx-text)] transition-colors hover:bg-[var(--nx-surface-elevated)] hover:text-[var(--nx-cyan)]"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </nav>

        {/* Zone 3: Single Primary Action (+ Mobile menu trigger on small viewports) */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('contact');
            }}
            className="hidden md:inline-flex items-center justify-center rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-medium text-white transition-all duration-150 hover:bg-[#1D4ED8] hover:shadow-[0_0_20px_rgba(37,99,235,0.45)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--nx-cyan)]"
          >
            Contact
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--nx-border)] text-[var(--nx-text)] md:hidden focus-visible:outline-2 focus-visible:outline-[var(--nx-cyan)]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-[var(--nx-border)] bg-[var(--nx-surface)] px-4 py-4 md:hidden">
          <div className="grid grid-cols-2 gap-2">
            {[...PRIMARY_NAV, ...MORE_NAV, { id: 'contact', label: 'Contact' }].map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                className="flex min-h-[44px] items-center rounded-lg px-3 py-2 text-sm font-medium text-[var(--nx-text)] hover:bg-[var(--nx-surface-elevated)] hover:text-[var(--nx-cyan)]"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-[var(--nx-border)] pt-3">
            <span className="text-xs text-[var(--nx-muted)]">Appearance</span>
            <button
              type="button"
              onClick={onToggleTheme}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--nx-border)] px-3.5 py-2 text-xs font-medium text-[var(--nx-text)]"
            >
              {isDark ? <Sun className="h-4 w-4 text-[#00F5FF]" /> : <Moon className="h-4 w-4 text-[#2563EB]" />}
              <span>{isDark ? 'Switch to Light' : 'Switch to Dark'}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
