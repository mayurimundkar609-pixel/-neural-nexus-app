import { useEffect, useRef, useState } from 'react';
import { Bot, Briefcase, Cpu, Send, Sparkles, X } from 'lucide-react';

type AssistantMode = 'general' | 'project' | 'recruiter';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  error?: boolean;
}

const QUICK_PROMPTS: Record<AssistantMode, string[]> = {
  general: [
    "Tell me about Mayuri's education and CGPA",
    'What skills is Mayuri currently learning?',
    'How can I contact Mayuri?',
  ],
  project: [
    'Explain the Smart City Plastic Waste simulation vs future IoT scope',
    'What is confirmed about the Personal Adviser Bot?',
    'Describe the Water Pollution Alarm and Traffic Management projects',
  ],
  recruiter: [
    'Generate a factual recruiter summary and list missing items',
    'Summarize verified programming & AI/ML readiness',
    'Which certificate issuers are confirmed vs placeholders?',
  ],
};

export default function NexaAssistant() {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<AssistantMode>('general');
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: "Hello, I'm NEXA — Mayuri Mundkar's AI portfolio assistant. Ask me about her education, skills, projects, certificates, or switch to Recruiter Mode for a factual overview.",
    },
  ]);

  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    if (open) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/nexa/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          mode,
          history: nextMessages.slice(-8).map((m) => ({ role: m.role, text: m.text })),
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setMessages((prev) => [
          ...prev,
          {
            id: `err-${Date.now()}`,
            role: 'assistant',
            text: json.error || 'NEXA could not respond right now.',
            error: true,
          },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            id: `a-${Date.now()}`,
            role: 'assistant',
            text: json.reply,
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: 'assistant',
          text: 'Network error communicating with NEXA backend.',
          error: true,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="no-print">
      {/* Floating Glowing Launcher */}
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open NEXA AI portfolio assistant"
          className="fixed right-5 bottom-5 z-40 inline-flex min-h-[48px] items-center gap-2.5 rounded-full border border-[#00F5FF]/45 bg-[#10142A] px-4 py-2.5 text-sm font-semibold text-[#F8FAFC] shadow-[0_0_26px_rgba(0,245,255,0.28)] transition-transform duration-150 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-[#00F5FF]"
        >
          <Sparkles className="h-4 w-4 text-[#00F5FF]" />
          <span>Ask NEXA</span>
        </button>
      )}

      {/* Glass Chat Panel */}
      {open && (
        <aside
          aria-label="NEXA AI Assistant"
          className="fixed right-4 bottom-4 z-50 flex h-[min(600px,82vh)] w-[min(420px,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-[var(--nx-border)] bg-[var(--nx-surface)] shadow-2xl"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[var(--nx-border)] px-4 py-3.5">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#00F5FF]/15 text-[var(--nx-cyan)]">
                <Bot className="h-4 w-4" />
              </div>
              <div>
                <h3 className="font-display text-sm font-bold text-[var(--nx-text)]">NEXA</h3>
                <p className="text-[11px] text-[var(--nx-muted)]">
                  Factual Portfolio AI Assistant
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close NEXA chat"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--nx-border)] text-[var(--nx-muted)] hover:text-[var(--nx-text)]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Mode Selector */}
          <div className="flex items-center gap-1 border-b border-[var(--nx-border)] bg-[var(--nx-bg)] p-1.5">
            {[
              { id: 'general' as const, label: 'General', icon: Bot },
              { id: 'project' as const, label: 'Projects', icon: Cpu },
              { id: 'recruiter' as const, label: 'Recruiter Mode', icon: Briefcase },
            ].map((item) => {
              const Icon = item.icon;
              const active = mode === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setMode(item.id)}
                  className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? 'bg-[#2563EB] text-white'
                      : 'text-[var(--nx-muted)] hover:text-[var(--nx-text)]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto p-4">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-line ${
                    m.role === 'user'
                      ? 'bg-[#2563EB] text-white'
                      : m.error
                      ? 'border border-rose-500/40 bg-rose-500/10 text-rose-300'
                      : 'border border-[var(--nx-border)] bg-[var(--nx-bg)] text-[var(--nx-text)]'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}

            {loading && (
              <div className="text-xs text-[var(--nx-muted)]">NEXA is thinking...</div>
            )}
          </div>

          {/* Quick Questions */}
          <div className="border-t border-[var(--nx-border)] bg-[var(--nx-bg)]/60 px-3 py-2">
            <div className="flex gap-1.5 overflow-x-auto pb-1">
              {QUICK_PROMPTS[mode].map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => sendMessage(q)}
                  disabled={loading}
                  className="shrink-0 rounded-lg border border-[var(--nx-border)] bg-[var(--nx-surface)] px-2.5 py-1 text-[11px] text-[var(--nx-muted)] hover:border-[var(--nx-cyan)] hover:text-[var(--nx-text)]"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          {/* Input Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="flex items-center gap-2 border-t border-[var(--nx-border)] p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                mode === 'recruiter'
                  ? 'Ask for factual recruiter summary...'
                  : 'Ask NEXA about Mayuri...'
              }
              maxLength={1500}
              className="flex-1 rounded-lg border border-[var(--nx-border)] bg-[var(--nx-bg)] px-3 py-2 text-xs text-[var(--nx-text)] focus:border-[var(--nx-cyan)] focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send message to NEXA"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#2563EB] text-white hover:bg-[#1D4ED8] disabled:opacity-50"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </aside>
      )}
    </div>
  );
}
