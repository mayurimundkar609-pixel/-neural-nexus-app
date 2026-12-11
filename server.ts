import express from 'express';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT) || 3000;

const app = express();
app.set('trust proxy', 1);
app.use(express.json({ limit: '100kb' }));

// Ensure safe server-side data storage directory inside workspace
const DATA_DIR = path.resolve(__dirname, '.server-data');
function ensureDataDir(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function getSafeDataFile(filename: string): string {
  const safeBase = path.basename(filename);
  const resolved = path.resolve(DATA_DIR, safeBase);
  if (!resolved.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid storage path');
  }
  return resolved;
}

// Gemini client factory (server-side only)
function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    throw new Error('GEMINI_API_KEY_MISSING');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

const FACTUAL_PORTFOLIO_CONTEXT = `
STRICT FACTUAL KNOWLEDGE BASE ABOUT MAYURI MUNDKAR (DO NOT INVENT ANYTHING OUTSIDE THIS):
- Name: Mayuri Mundkar
- Role: Aspiring AI Software Engineer
- Education: Second-Year B.Tech Computer Engineering
- College: Dr. D. Y. Patil College of Engineering and Innovation, Varale Campus, Talegaon Dabhade
- CGPA: 8.16
- Location: Maharashtra, India
- Email: mayurimundkar609@gmail.com
- GitHub: https://github.com/mayurimundkar609-pixel
- LinkedIn: https://www.linkedin.com/in/mayuri-mundkar-119822396/
- Existing Portfolio: https://mayurimundkar609-pixel.github.io/mayuri-mundkar-portfolio/
- Career Objective: Become an AI Software Engineer and develop intelligent, useful technology solutions.
- Confirmed Skills & Proficiency Levels:
  * C (Learning)
  * C++ (Learning)
  * Python (Beginner)
  * Data Structures and Algorithms (Learning)
  * AI/ML Fundamentals (Fundamentals)
  * IoT Fundamentals (Fundamentals)
  * Software Development Fundamentals (Fundamentals)
  * Web Development Fundamentals (Fundamentals)
  * Personal Interests: Emerging technologies, Japanese learning
- Confirmed Projects:
  1. IoT Based Plastic Waste Management System for Smart City Application (Live demo: https://io-t-l8e9.vercel.app/).
     Current simulation: manual bin-fill-level input, empty/half/full progress visualization, full-bin alert.
     Proposed future hardware scope (NOT yet built): ultrasonic sensor, ESP32/NodeMCU, Wi-Fi, cloud monitoring, mobile alerts, GPS-based waste collection.
  2. Personal Adviser Bot (Live demo: https://personal-finance-advisor-bot-ten.vercel.app/).
     Only the live web deployment is confirmed; specific internal tech stack, model, or backend implementation details are currently placeholders and must be stated as not yet documented.
  3. Water Pollution Alarm System:
     Academic project exploring TDS, turbidity, and ESP32-based water-quality monitoring.
  4. Traffic Management System:
     Academic project involving traffic density, congestion, average speed, signal delay, and accident-rate metrics.
- Confirmed Certificate Issuers (exact titles, dates, and verification links are currently placeholders):
  C and C++, Adobe, Bajaj, NASSCOM, LinkedIn Learning, Cisco.
- Missing / Placeholder Items (explicitly note when asked, never fabricate):
  * Exact internship or work experience: None listed / Not applicable (second-year student).
  * Exact certificate titles, dates, and verification URLs: Placeholder.
  * Resume PDF: Placeholder until uploaded.
  * LeetCode, HackerRank, Kaggle, Hugging Face URLs: Placeholders.
  * WhatsApp number: Placeholder.
`;

// 1. NEXA AI Assistant Endpoint
app.post('/api/nexa/chat', async (req, res) => {
  try {
    const { message, mode = 'general', history = [] } = req.body ?? {};
    if (typeof message !== 'string' || !message.trim() || message.length > 1500) {
      res.status(400).json({ error: 'Please enter a valid message under 1500 characters.' });
      return;
    }

    const allowedModes = new Set(['general', 'project', 'recruiter']);
    const safeMode = allowedModes.has(mode) ? mode : 'general';

    const modeInstructions: Record<string, string> = {
      general:
        'Answer concisely and helpfully as NEXA, Mayuri Mundkar’s portfolio assistant. Stick strictly to confirmed facts. Keep replies clear, structured, and under 180 words unless detailed project explanation is requested.',
      project:
        'You are in Project Explanation Mode. Clearly separate current implemented simulation/academic exploration from proposed future hardware/AI scope. Never claim proposed features are already built.',
      recruiter:
        'You are in Recruiter Mode. Provide a crisp, factual professional summary of Mayuri Mundkar based ONLY on confirmed facts (education, 8.16 CGPA, skills with exact proficiency labels, 4 projects, 6 certificate issuers). Explicitly list any missing details (e.g., exact certificate titles/dates, work experience, Personal Adviser Bot internal stack, coding platform links) rather than guessing.',
    };

    const safeHistory = Array.isArray(history)
      ? history
          .slice(-8)
          .filter(
            (item): item is { role: 'user' | 'assistant'; text: string } =>
              Boolean(item) &&
              (item.role === 'user' || item.role === 'assistant') &&
              typeof item.text === 'string' &&
              item.text.length <= 2000
          )
      : [];

    const conversationText = safeHistory
      .map((h) => `${h.role === 'user' ? 'Visitor' : 'NEXA'}: ${h.text}`)
      .join('\n');

    const prompt = conversationText
      ? `Previous conversation:\n${conversationText}\n\nVisitor: ${message.trim()}`
      : `Visitor: ${message.trim()}`;

    const ai = getGeminiClient();
    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: prompt,
      config: {
        systemInstruction: `${FACTUAL_PORTFOLIO_CONTEXT}\n\nBEHAVIOR RULE:\n${modeInstructions[safeMode]}\nIf asked for contact info, provide Mayuri's email (mayurimundkar609@gmail.com), LinkedIn, and GitHub URLs.`,
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
      },
    });

    const reply = response.text?.trim();
    if (!reply) {
      res.status(502).json({ error: 'NEXA received an empty response from the AI service.' });
      return;
    }

    res.json({ reply, mode: safeMode });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Unknown error';
    if (msg === 'GEMINI_API_KEY_MISSING') {
      res.status(503).json({
        error:
          'NEXA is waiting for GEMINI_API_KEY to be configured in Settings > Secrets.',
      });
      return;
    }
    const statusMatch = msg.match(/\b(400|403|404|429)\b/);
    const statusCode = statusMatch ? Number(statusMatch[1]) : 500;
    res.status(statusCode).json({
      error:
        statusCode === 429
          ? 'AI rate limit reached. Please wait a moment and try again.'
          : statusCode === 403 || statusCode === 400
          ? 'Please verify the GEMINI_API_KEY in Settings > Secrets.'
          : 'Unable to reach NEXA right now. Please try again shortly.',
    });
  }
});

// 2. GitHub Live REST API Proxy (with 5-min in-memory cache)
interface GitHubCache {
  fetchedAt: number;
  data: unknown;
}
let githubCache: GitHubCache | null = null;
const GITHUB_CACHE_TTL_MS = 5 * 60 * 1000;

app.get('/api/github', async (_req, res) => {
  try {
    if (githubCache && Date.now() - githubCache.fetchedAt < GITHUB_CACHE_TTL_MS) {
      res.json(githubCache.data);
      return;
    }

    const username = 'mayurimundkar609-pixel';
    const headers: Record<string, string> = {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'neural-nexus-portfolio',
    };
    if (process.env.GITHUB_TOKEN) {
      headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    }

    const [profileRes, reposRes, eventsRes] = await Promise.all([
      fetch(`https://api.github.com/users/${username}`, { headers }),
      fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=12`, { headers }),
      fetch(`https://api.github.com/users/${username}/events/public?per_page=20`, { headers }),
    ]);

    if (!profileRes.ok) {
      res.status(profileRes.status).json({
        error:
          profileRes.status === 403
            ? 'GitHub API rate limit temporarily reached. Try again in a few minutes.'
            : `GitHub API returned status ${profileRes.status}.`,
      });
      return;
    }

    const profile = await profileRes.json();
    const repos = reposRes.ok ? await reposRes.json() : [];
    const events = eventsRes.ok ? await eventsRes.json() : [];

    const languageCounts: Record<string, number> = {};
    const formattedRepos = Array.isArray(repos)
      ? repos.map((r: Record<string, unknown>) => {
          const lang = typeof r.language === 'string' ? r.language : null;
          if (lang) {
            languageCounts[lang] = (languageCounts[lang] || 0) + 1;
          }
          return {
            id: r.id,
            name: r.name,
            description: r.description || 'No description provided in repository.',
            html_url: r.html_url,
            homepage: r.homepage || null,
            language: lang,
            stargazers_count: typeof r.stargazers_count === 'number' ? r.stargazers_count : 0,
            forks_count: typeof r.forks_count === 'number' ? r.forks_count : 0,
            updated_at: r.updated_at,
            fork: Boolean(r.fork),
          };
        })
      : [];

    const pushEvents = Array.isArray(events)
      ? events
          .filter((e: Record<string, unknown>) => e.type === 'PushEvent')
          .slice(0, 6)
          .map((e: Record<string, unknown>) => {
            const payload = (e.payload ?? {}) as Record<string, unknown>;
            const commits = Array.isArray(payload.commits) ? payload.commits : [];
            const repoObj = (e.repo ?? {}) as Record<string, unknown>;
            return {
              id: e.id,
              repo: typeof repoObj.name === 'string' ? repoObj.name : username,
              commitCount: commits.length,
              createdAt: e.created_at,
            };
          })
      : [];

    const payload = {
      profile: {
        login: profile.login,
        name: profile.name || 'Mayuri Mundkar',
        avatar_url: profile.avatar_url,
        html_url: profile.html_url,
        bio: profile.bio,
        public_repos: profile.public_repos ?? 0,
        followers: profile.followers ?? 0,
        following: profile.following ?? 0,
        created_at: profile.created_at,
      },
      repos: formattedRepos,
      languages: Object.entries(languageCounts).map(([name, count]) => ({ name, count })),
      recentPushEvents: pushEvents,
      fetchedAt: new Date().toISOString(),
    };

    githubCache = { fetchedAt: Date.now(), data: payload };
    res.json(payload);
  } catch {
    res.status(502).json({ error: 'Unable to fetch live GitHub data right now.' });
  }
});

// 3. Contact Form Endpoint with Validation, Honeypot, Challenge, Rate Limit & Optional Email Dispatch
const contactRateLimit = new Map<string, number[]>();
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;

app.post('/api/contact', async (req, res) => {
  try {
    const clientIp = req.ip || 'unknown';
    const now = Date.now();
    const history = (contactRateLimit.get(clientIp) || []).filter((ts) => now - ts < RATE_WINDOW_MS);
    if (history.length >= RATE_MAX_REQUESTS) {
      res.status(429).json({
        error: 'Too many submissions from this address. Please wait 15 minutes before sending another message.',
      });
      return;
    }

    const { name, email, subject, message, website, challengeA, challengeB, challengeAnswer } = req.body ?? {};

    // Honeypot check
    if (typeof website === 'string' && website.trim().length > 0) {
      res.status(400).json({ error: 'Spam protection triggered.' });
      return;
    }

    // Human arithmetic challenge check
    const expected = Number(challengeA) + Number(challengeB);
    if (
      !Number.isFinite(expected) ||
      Number(challengeA) < 1 ||
      Number(challengeA) > 20 ||
      Number(challengeB) < 1 ||
      Number(challengeB) > 20 ||
      Number(challengeAnswer) !== expected
    ) {
      res.status(400).json({ error: 'Verification answer is incorrect. Please solve the math check.' });
      return;
    }

    if (typeof name !== 'string' || name.trim().length < 2 || name.length > 100) {
      res.status(400).json({ error: 'Please provide your name (2–100 characters).' });
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (typeof email !== 'string' || !emailRegex.test(email.trim()) || email.length > 160) {
      res.status(400).json({ error: 'Please provide a valid email address.' });
      return;
    }
    if (typeof subject !== 'string' || subject.trim().length < 3 || subject.length > 160) {
      res.status(400).json({ error: 'Please provide a subject (3–160 characters).' });
      return;
    }
    if (typeof message !== 'string' || message.trim().length < 10 || message.length > 3000) {
      res.status(400).json({ error: 'Please enter a message (10–3000 characters).' });
      return;
    }

    history.push(now);
    contactRateLimit.set(clientIp, history);

    const record = {
      id: `msg_${now}`,
      name: name.trim(),
      email: email.trim(),
      subject: subject.trim(),
      message: message.trim(),
      submittedAt: new Date(now).toISOString(),
    };

    ensureDataDir();
    const file = getSafeDataFile('contact-submissions.json');
    let existing: unknown[] = [];
    if (fs.existsSync(file)) {
      try {
        const parsed = JSON.parse(fs.readFileSync(file, 'utf8'));
        if (Array.isArray(parsed)) existing = parsed;
      } catch {
        existing = [];
      }
    }
    existing.push(record);
    fs.writeFileSync(file, JSON.stringify(existing.slice(-100), null, 2));

    let deliveryMode: 'email' | 'stored' = 'stored';
    const resendKey = process.env.RESEND_API_KEY;
    const recipient = process.env.CONTACT_RECIPIENT_EMAIL || 'mayurimundkar609@gmail.com';
    if (resendKey) {
      const emailRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: 'Neural Nexus Portfolio <onboarding@resend.dev>',
          to: [recipient],
          reply_to: record.email,
          subject: `[NEURAL NEXUS] ${record.subject}`,
          text: `From: ${record.name} <${record.email}>\nSubmitted: ${record.submittedAt}\n\n${record.message}`,
        }),
      });
      if (emailRes.ok) {
        deliveryMode = 'email';
      }
    }

    res.json({
      ok: true,
      deliveryMode,
      message:
        deliveryMode === 'email'
          ? 'Your message has been delivered to Mayuri Mundkar via email.'
          : 'Your message has been securely recorded by the portfolio backend.',
    });
  } catch {
    res.status(500).json({ error: 'Unable to submit message right now. Please email mayurimundkar609@gmail.com directly.' });
  }
});

// 4. Privacy-Conscious Visitor Analytics (Opt-In Only, Aggregate Counts, No PII)
interface AnalyticsStore {
  consentedSessions: number;
  pageViews: number;
  sectionInteractions: Record<string, number>;
  lastUpdated: string;
}

function readAnalytics(): AnalyticsStore {
  try {
    ensureDataDir();
    const file = getSafeDataFile('analytics.json');
    if (fs.existsSync(file)) {
      return JSON.parse(fs.readFileSync(file, 'utf8')) as AnalyticsStore;
    }
  } catch {
    // ignore
  }
  return {
    consentedSessions: 0,
    pageViews: 0,
    sectionInteractions: {},
    lastUpdated: new Date().toISOString(),
  };
}

app.get('/api/analytics/summary', (_req, res) => {
  res.json(readAnalytics());
});

app.post('/api/analytics', (req, res) => {
  try {
    const { type, target } = req.body ?? {};
    const store = readAnalytics();
    if (type === 'session') {
      store.consentedSessions += 1;
      store.pageViews += 1;
    } else if (type === 'section' && typeof target === 'string' && target.length <= 40) {
      const cleanTarget = target.replace(/[^a-zA-Z0-9_-]/g, '');
      if (cleanTarget) {
        store.sectionInteractions[cleanTarget] = (store.sectionInteractions[cleanTarget] || 0) + 1;
      }
    }
    store.lastUpdated = new Date().toISOString();
    ensureDataDir();
    fs.writeFileSync(getSafeDataFile('analytics.json'), JSON.stringify(store, null, 2));
    res.json({ ok: true, summary: store });
  } catch {
    res.status(500).json({ error: 'Analytics update failed.' });
  }
});

async function startServer(): Promise<void> {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('/{*splat}', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`NEURAL NEXUS server running on http://localhost:${PORT}`);
  });
}

startServer();
