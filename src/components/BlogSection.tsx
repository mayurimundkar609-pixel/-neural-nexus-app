import { useEffect, useState } from 'react';
import { BookOpen, Plus, Search, X } from 'lucide-react';
import { BlogPostEntry, INITIAL_BLOG_POSTS } from '../data/portfolioData';

const BLOG_CATEGORIES: Array<'All' | BlogPostEntry['category']> = [
  'All',
  'Programming',
  'AI/ML',
  'IoT',
  'Web Development',
  'Project Development',
  'Learning Notes',
];

export default function BlogSection() {
  const [posts, setPosts] = useState<BlogPostEntry[]>(INITIAL_BLOG_POSTS);
  const [category, setCategory] = useState<'All' | BlogPostEntry['category']>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState<string>('All');
  const [activePost, setActivePost] = useState<BlogPostEntry | null>(null);

  const [creating, setCreating] = useState(false);
  const [draftTitle, setDraftTitle] = useState('');
  const [draftCat, setDraftCat] = useState<BlogPostEntry['category']>('Learning Notes');
  const [draftTags, setDraftTags] = useState('');
  const [draftSummary, setDraftSummary] = useState('');
  const [draftContent, setDraftContent] = useState('');

  useEffect(() => {
    try {
      const saved = localStorage.getItem('nx_blog_posts');
      if (saved) setPosts(JSON.parse(saved));
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActivePost(null);
    };
    if (activePost) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activePost]);

  const allTags = Array.from(new Set(posts.flatMap((p) => p.tags)));

  const filteredPosts = posts.filter((post) => {
    const catMatch = category === 'All' || post.category === category;
    const tagMatch = selectedTag === 'All' || post.tags.includes(selectedTag);
    const q = searchQuery.trim().toLowerCase();
    const searchMatch =
      !q ||
      post.title.toLowerCase().includes(q) ||
      post.summary.toLowerCase().includes(q) ||
      post.tags.some((t) => t.toLowerCase().includes(q));
    return catMatch && tagMatch && searchMatch;
  });

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draftTitle.trim() || !draftContent.trim()) return;
    const entry: BlogPostEntry = {
      id: `log-${Date.now()}`,
      title: draftTitle.trim(),
      category: draftCat,
      dateLabel: new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      }),
      tags: draftTags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      summary: draftSummary.trim() || draftContent.trim().slice(0, 120),
      content: draftContent.trim(),
      isPlaceholder: false,
    };
    const next = [entry, ...posts];
    setPosts(next);
    try {
      localStorage.setItem('nx_blog_posts', JSON.stringify(next));
    } catch {
      // ignore
    }
    setDraftTitle('');
    setDraftTags('');
    setDraftSummary('');
    setDraftContent('');
    setCreating(false);
  };

  return (
    <section
      id="blog"
      aria-labelledby="blog-heading"
      className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="max-w-2xl">
          <p className="font-mono-tech text-xs text-[var(--nx-violet)]">
            Engineering Notes & Build Logs
          </p>
          <h2
            id="blog-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--nx-text)] sm:text-4xl"
          >
            Technical Blog & Build Logs
          </h2>
          <p className="mt-2 text-sm text-[var(--nx-muted)]">
            Initialized with empty placeholder slots ready for study notes, project experiments,
            and chronological build logs.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setCreating((prev) => !prev)}
          className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1D4ED8] whitespace-nowrap shrink-0"
        >
          <Plus className="h-4 w-4" />
          <span>{creating ? 'Close Editor' : 'New Build Log'}</span>
        </button>
      </div>

      {/* Create Build Log Form */}
      {creating && (
        <form
          onSubmit={handleCreatePost}
          className="mt-6 rounded-2xl nx-glass p-6 space-y-4"
        >
          <p className="text-sm font-semibold text-[var(--nx-text)]">
            Publish Build Log Entry (Saved Locally)
          </p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <input
              type="text"
              required
              placeholder="Article or build log title"
              value={draftTitle}
              onChange={(e) => setDraftTitle(e.target.value)}
              className="rounded-lg border border-[var(--nx-border)] bg-[var(--nx-bg)] px-3.5 py-2.5 text-sm text-[var(--nx-text)] sm:col-span-2"
            />
            <select
              value={draftCat}
              onChange={(e) => setDraftCat(e.target.value as BlogPostEntry['category'])}
              className="rounded-lg border border-[var(--nx-border)] bg-[var(--nx-bg)] px-3.5 py-2.5 text-sm text-[var(--nx-text)]"
            >
              {BLOG_CATEGORIES.filter((c) => c !== 'All').map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <input
              type="text"
              placeholder="Tags (comma-separated, e.g. Python, DSA)"
              value={draftTags}
              onChange={(e) => setDraftTags(e.target.value)}
              className="rounded-lg border border-[var(--nx-border)] bg-[var(--nx-bg)] px-3.5 py-2.5 text-sm text-[var(--nx-text)]"
            />
            <input
              type="text"
              placeholder="Short summary"
              value={draftSummary}
              onChange={(e) => setDraftSummary(e.target.value)}
              className="rounded-lg border border-[var(--nx-border)] bg-[var(--nx-bg)] px-3.5 py-2.5 text-sm text-[var(--nx-text)]"
            />
          </div>
          <textarea
            required
            rows={4}
            placeholder="Write your engineering reflection or technical notes..."
            value={draftContent}
            onChange={(e) => setDraftContent(e.target.value)}
            className="w-full rounded-lg border border-[var(--nx-border)] bg-[var(--nx-bg)] px-3.5 py-2.5 text-sm text-[var(--nx-text)]"
          />
          <button
            type="submit"
            className="rounded-lg bg-[#2563EB] px-5 py-2 text-xs font-semibold text-white hover:bg-[#1D4ED8]"
          >
            Publish Entry
          </button>
        </form>
      )}

      {/* Search & Filter Toolbar */}
      <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-1.5 rounded-xl border border-[var(--nx-border)] bg-[var(--nx-surface)] p-1.5">
          {BLOG_CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`min-h-[34px] rounded-lg px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#2563EB] text-white'
                    : 'text-[var(--nx-muted)] hover:text-[var(--nx-text)]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 sm:w-64 sm:flex-none">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--nx-muted)]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search build logs..."
              aria-label="Search build logs"
              className="w-full rounded-lg border border-[var(--nx-border)] bg-[var(--nx-surface)] py-2 pl-9 pr-3 text-xs text-[var(--nx-text)] focus:border-[var(--nx-cyan)] focus:outline-none"
            />
          </div>

          <select
            aria-label="Filter by tag"
            value={selectedTag}
            onChange={(e) => setSelectedTag(e.target.value)}
            className="rounded-lg border border-[var(--nx-border)] bg-[var(--nx-surface)] px-3 py-2 text-xs text-[var(--nx-text)]"
          >
            <option value="All">All Tags</option>
            {allTags.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Posts List */}
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
        {filteredPosts.length === 0 ? (
          <div className="col-span-full rounded-2xl nx-glass p-8 text-center text-sm text-[var(--nx-muted)]">
            No matching build logs found for this filter.
          </div>
        ) : (
          filteredPosts.map((post) => (
            <article
              key={post.id}
              className="flex flex-col justify-between rounded-2xl nx-glass p-6"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--nx-muted)]">
                  <span className="font-medium text-[var(--nx-cyan)]">{post.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-tech">{post.dateLabel}</span>
                </div>
                <h3 className="mt-2 font-display text-lg font-bold text-[var(--nx-text)]">
                  {post.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--nx-muted)]">
                  {post.summary}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[var(--nx-border)] pt-4 text-xs">
                <span className="font-mono-tech text-[var(--nx-muted)]">
                  {post.tags.join(' · ') || 'General'}
                </span>
                <button
                  type="button"
                  onClick={() => setActivePost(post)}
                  className="inline-flex items-center gap-1.5 font-medium text-[var(--nx-cyan)] hover:underline"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>Read Entry</span>
                </button>
              </div>
            </article>
          ))
        )}
      </div>

      {/* Article Reader Modal */}
      {activePost && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="blog-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setActivePost(null)}
        >
          <div
            className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[var(--nx-border)] bg-[var(--nx-surface)] p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[var(--nx-border)] pb-4">
              <div>
                <p className="font-mono-tech text-xs text-[var(--nx-cyan)]">
                  {activePost.category} · {activePost.dateLabel}
                </p>
                <h3
                  id="blog-modal-title"
                  className="mt-1.5 font-display text-2xl font-bold text-[var(--nx-text)]"
                >
                  {activePost.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActivePost(null)}
                aria-label="Close article"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--nx-border)] text-[var(--nx-text)]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-[var(--nx-muted)]">
              <p className="whitespace-pre-line text-[var(--nx-text)]">{activePost.content}</p>
              <p className="border-t border-[var(--nx-border)] pt-4 font-mono-tech text-xs">
                Tags: {activePost.tags.join(' · ') || 'None'}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
