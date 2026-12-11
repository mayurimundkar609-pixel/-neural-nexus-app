import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Code2, Edit3, GitCommitHorizontal, Github, RefreshCw, Star } from 'lucide-react';
import { CodingProfile, INITIAL_CODING_PROFILES, PROFILE } from '../data/portfolioData';

interface GitHubRepo {
  id: number;
  name: string;
  description: string;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  fork: boolean;
}

interface GitHubData {
  profile: {
    login: string;
    name: string;
    avatar_url: string;
    html_url: string;
    bio: string | null;
    public_repos: number;
    followers: number;
    following: number;
  };
  repos: GitHubRepo[];
  languages: Array<{ name: string; count: number }>;
  recentPushEvents: Array<{
    id: string;
    repo: string;
    commitCount: number;
    createdAt: string;
  }>;
  fetchedAt: string;
}

export default function GitHubAndProfilesSection() {
  const [githubData, setGithubData] = useState<GitHubData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');

  const [profiles, setProfiles] = useState<CodingProfile[]>(INITIAL_CODING_PROFILES);
  const [editingProfileId, setEditingProfileId] = useState<string | null>(null);
  const [urlDraft, setUrlDraft] = useState<string>('');

  const fetchGitHub = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/github');
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || 'Unable to load GitHub repositories right now.');
        setGithubData(null);
      } else {
        setGithubData(json as GitHubData);
      }
    } catch {
      setError('Network error while connecting to GitHub REST API.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGitHub();
    try {
      const saved = localStorage.getItem('nx_coding_profiles');
      if (saved) setProfiles(JSON.parse(saved));
    } catch {
      // ignore
    }
  }, []);

  const handleSaveProfileUrl = (id: string) => {
    const clean = urlDraft.trim();
    const next = profiles.map((p) =>
      p.id === id
        ? {
            ...p,
            url: clean,
            isPlaceholder: clean.length === 0,
          }
        : p
    );
    setProfiles(next);
    try {
      localStorage.setItem('nx_coding_profiles', JSON.stringify(next));
    } catch {
      // ignore
    }
    setEditingProfileId(null);
  };

  return (
    <section
      id="profiles"
      aria-labelledby="profiles-heading"
      className="relative z-10 mx-auto max-w-7xl space-y-12 px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="max-w-2xl">
          <p className="font-mono-tech text-xs text-[var(--nx-cyan)]">Live Developer Activity</p>
          <h2
            id="profiles-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--nx-text)] sm:text-4xl"
          >
            GitHub & Coding Profiles
          </h2>
          <p className="mt-2 text-sm text-[var(--nx-muted)]">
            Connected directly to the GitHub REST API for real public repositories and activity.
            External coding platforms show editable placeholders until profile URLs are supplied.
          </p>
        </div>

        <button
          type="button"
          onClick={fetchGitHub}
          disabled={loading}
          className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[var(--nx-border)] bg-[var(--nx-surface)] px-4 py-2 text-xs font-medium text-[var(--nx-text)] hover:border-[var(--nx-cyan)] disabled:opacity-50"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
          <span>{loading ? 'Refreshing...' : 'Refresh GitHub'}</span>
        </button>
      </div>

      {/* Live GitHub Panel */}
      <div className="rounded-2xl nx-glass p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--nx-border)] pb-5">
          <div className="flex items-center gap-3">
            <Github className="h-6 w-6 text-[var(--nx-cyan)]" />
            <div>
              <h3 className="font-display text-lg font-bold text-[var(--nx-text)]">
                @{PROFILE.githubUsername}
              </h3>
              <p className="text-xs text-[var(--nx-muted)]">
                Live GitHub REST API Feed
              </p>
            </div>
          </div>

          {githubData && (
            <div className="flex flex-wrap items-center gap-6 text-xs">
              <div>
                <span className="text-[var(--nx-muted)]">Public Repos: </span>
                <span className="font-mono-tech font-semibold text-[var(--nx-text)] tabular-nums">
                  {githubData.profile.public_repos}
                </span>
              </div>
              <div>
                <span className="text-[var(--nx-muted)]">Followers: </span>
                <span className="font-mono-tech font-semibold text-[var(--nx-text)] tabular-nums">
                  {githubData.profile.followers}
                </span>
              </div>
              <a
                href={githubData.profile.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-[var(--nx-cyan)] hover:underline"
              >
                <span>Open GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          )}
        </div>

        {loading && (
          <div className="py-10 text-center text-sm text-[var(--nx-muted)]">
            Fetching live repositories from GitHub...
          </div>
        )}

        {!loading && error && (
          <div className="mt-6 rounded-xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-rose-300">
            {error}{' '}
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-medium"
            >
              Visit GitHub profile directly
            </a>
            .
          </div>
        )}

        {!loading && githubData && (
          <div className="mt-6 space-y-8">
            {/* Detected Languages */}
            {githubData.languages.length > 0 && (
              <div className="flex flex-wrap items-center gap-4 text-xs text-[var(--nx-muted)]">
                <span className="font-semibold text-[var(--nx-text)]">Detected Languages:</span>
                {githubData.languages.map((lang) => (
                  <span key={lang.name} className="font-mono-tech tabular-nums">
                    {lang.name} ({lang.count})
                  </span>
                ))}
              </div>
            )}

            {/* Repository Grid */}
            {githubData.repos.length === 0 ? (
              <p className="text-sm text-[var(--nx-muted)]">
                No public repositories found on this account yet.
              </p>
            ) : (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {githubData.repos.slice(0, 6).map((repo) => (
                  <a
                    key={repo.id}
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col justify-between rounded-xl border border-[var(--nx-border)] bg-[var(--nx-bg)] p-4 transition-colors hover:border-[var(--nx-cyan)]"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <p className="font-display text-sm font-semibold text-[var(--nx-text)] group-hover:text-[var(--nx-cyan)]">
                          {repo.name}
                        </p>
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[var(--nx-muted)]" />
                      </div>
                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[var(--nx-muted)]">
                        {repo.description}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between text-[11px] font-mono-tech text-[var(--nx-muted)]">
                      <span>{repo.language || 'Repository'}</span>
                      <span className="inline-flex items-center gap-1 tabular-nums">
                        <Star className="h-3 w-3" />
                        {repo.stargazers_count}
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            )}

            {/* Recent Public Push Events */}
            {githubData.recentPushEvents.length > 0 && (
              <div className="border-t border-[var(--nx-border)] pt-5">
                <p className="text-xs font-semibold text-[var(--nx-text)]">
                  Recent Public Commit Activity
                </p>
                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                  {githubData.recentPushEvents.map((ev) => (
                    <div
                      key={ev.id}
                      className="flex items-center gap-2.5 text-xs text-[var(--nx-muted)]"
                    >
                      <GitCommitHorizontal className="h-4 w-4 shrink-0 text-[var(--nx-violet)]" />
                      <span className="truncate">{ev.repo}</span>
                      <span className="font-mono-tech shrink-0 tabular-nums">
                        · {ev.commitCount} commit{ev.commitCount === 1 ? '' : 's'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Coding Platforms Grid (LeetCode, HackerRank, Kaggle, Hugging Face) */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {profiles
          .filter((p) => p.platform !== 'GitHub')
          .map((profile) => {
            const isEditing = editingProfileId === profile.id;
            return (
              <div key={profile.id} className="rounded-2xl nx-glass p-5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Code2 className="h-4 w-4 text-[var(--nx-cyan)]" />
                    <h3 className="font-display text-base font-bold text-[var(--nx-text)]">
                      {profile.platform}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      if (isEditing) {
                        setEditingProfileId(null);
                      } else {
                        setEditingProfileId(profile.id);
                        setUrlDraft(profile.url);
                      }
                    }}
                    aria-label={`Edit ${profile.platform} URL`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--nx-border)] text-[var(--nx-muted)] hover:text-[var(--nx-cyan)]"
                  >
                    <Edit3 className="h-3.5 w-3.5" />
                  </button>
                </div>

                {isEditing ? (
                  <div className="mt-3 space-y-2">
                    <input
                      type="url"
                      value={urlDraft}
                      onChange={(e) => setUrlDraft(e.target.value)}
                      placeholder={`https://.../${profile.platform.toLowerCase()}`}
                      className="w-full rounded-lg border border-[var(--nx-border)] bg-[var(--nx-bg)] px-3 py-1.5 text-xs text-[var(--nx-text)]"
                    />
                    <button
                      type="button"
                      onClick={() => handleSaveProfileUrl(profile.id)}
                      className="inline-flex items-center gap-1 rounded-lg bg-[#2563EB] px-3 py-1.5 text-xs font-semibold text-white"
                    >
                      <Check className="h-3.5 w-3.5" />
                      <span>Save URL</span>
                    </button>
                  </div>
                ) : profile.url ? (
                  <div className="mt-3">
                    <a
                      href={profile.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[var(--nx-cyan)] hover:underline"
                    >
                      <span>View {profile.platform} Profile</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <p className="mt-2 text-xs text-[var(--nx-muted)]">
                      External profile linked. Live ratings are never fabricated.
                    </p>
                  </div>
                ) : (
                  <p className="mt-3 text-xs leading-relaxed text-[var(--nx-muted)]">
                    {profile.note}
                  </p>
                )}
              </div>
            );
          })}
      </div>
    </section>
  );
}
