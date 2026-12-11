import { useEffect, useState } from 'react';
import { BarChart3, ShieldCheck, X } from 'lucide-react';

interface AnalyticsConsentBannerProps {
  consent: 'pending' | 'accepted' | 'declined';
  onAccept: () => void;
  onDecline: () => void;
}

export default function AnalyticsConsentBanner({
  consent,
  onAccept,
  onDecline,
}: AnalyticsConsentBannerProps) {
  const [visibleAfterDwell, setVisibleAfterDwell] = useState(false);

  // Obey anti-arrival-popup rule: wait >= 10s dwell before surfacing consent prompt
  useEffect(() => {
    if (consent !== 'pending') return;
    const timer = window.setTimeout(() => {
      setVisibleAfterDwell(true);
    }, 10500);
    return () => window.clearTimeout(timer);
  }, [consent]);

  if (consent !== 'pending' || !visibleAfterDwell) {
    return null;
  }

  return (
    <div
      role="region"
      aria-label="Privacy-conscious analytics consent"
      className="fixed bottom-4 left-4 z-40 max-w-sm rounded-2xl border border-[var(--nx-border)] bg-[var(--nx-surface)] p-4 shadow-2xl no-print"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-[var(--nx-text)]">
          <ShieldCheck className="h-4 w-4 text-[var(--nx-cyan)]" />
          <span>Privacy-First Visitor Analytics</span>
        </div>
        <button
          type="button"
          onClick={onDecline}
          aria-label="Decline analytics"
          className="text-[var(--nx-muted)] hover:text-[var(--nx-text)]"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
      <p className="mt-2 text-xs leading-relaxed text-[var(--nx-muted)]">
        May we count your anonymous visit? Zero cookies, IP addresses, or personal data are
        collected.
      </p>
      <div className="mt-3 flex items-center gap-2">
        <button
          type="button"
          onClick={onAccept}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#1D4ED8]"
        >
          <BarChart3 className="h-3.5 w-3.5" />
          <span>Allow Anonymous Count</span>
        </button>
        <button
          type="button"
          onClick={onDecline}
          className="rounded-lg border border-[var(--nx-border)] px-3 py-1.5 text-xs font-medium text-[var(--nx-muted)] hover:text-[var(--nx-text)]"
        >
          No Thanks
        </button>
      </div>
    </div>
  );
}
