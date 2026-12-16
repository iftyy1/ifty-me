import React, { useRef, useState } from 'react';
import { ArrowUpRight, Calendar, FileText, Github, Linkedin, Mail, Sparkles } from 'lucide-react';
import { AGENT_QUICK_PROMPTS } from '../data/portfolio';

const WORKER_URL = 'https://ifty-chat.leftover-web.workers.dev';

const FALLBACKS: Record<string, string> = {
  stack:
    'AI: Azure AI Foundry, Google AI Studio, OpenRouter, Vercel AI SDK, PyTorch, pgvector RAG. Web: Next.js, React, TypeScript, Django, PostgreSQL, Drizzle ORM. Billing: Stripe & Airwallex.',
  shipped:
    'Co-founded Teachn.io (500+ organic students, HKD 230K+ funded), own Hire-a-Mind at Inument (+90% UX satisfaction, -70% delivery time), and previously rebuilt Naiyani into a multi-model agentic product (+45% engagement, -95% data errors). Also built Track Easy & Project U for fun, plus CMPA-Net & Aus Rice Yield ML experiments.',
  agent:
    'Built specialist multi-agent hierarchies with persistent student memory on Teachn.io, and multi-model tool-calling + RAG assistants in production at Naiyani.',
  roles:
    'Open to remote AI Product Manager, AI Product Engineer, and Product Engineer roles, plus select 0 → 1 AI product builds.',
};

function getFallback(q: string): string {
  const l = q.toLowerCase();
  if (/stack|tech|tool|model|llm|azure|vercel/.test(l)) return FALLBACKS.stack;
  if (/agent|memory|architect|multi|rag/.test(l)) return FALLBACKS.agent;
  if (/role|hire|job|open|avail|remote|freelance/.test(l)) return FALLBACKS.roles;
  return FALLBACKS.shipped;
}

export const ContactSection: React.FC = () => {
  const [mode, setMode] = useState<'agent' | 'enquiry'>('enquiry');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const [prompt, setPrompt] = useState('');
  const [asked, setAsked] = useState('What have you shipped?');
  const [reply, setReply] = useState(FALLBACKS.shipped);
  const [busy, setBusy] = useState(false);
  const historyRef = useRef<{ role: 'user' | 'assistant'; content: string }[]>([]);

  const handleEnquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      name ? `Portfolio enquiry from ${name}` : 'Portfolio enquiry — ifty.me'
    );
    const body = encodeURIComponent(
      `${message || 'Hi Ifty, I would love to connect about an AI product role or project.'}\n\n${
        name ? `From: ${name}` : ''
      }${email ? ` (${email})` : ''}`
    );
    window.location.href = `mailto:arifinhudaifty@gmail.com?subject=${subject}&body=${body}`;
  };

  const askAgent = async (q: string) => {
    const text = q.trim();
    if (!text || busy) return;
    setPrompt('');
    setAsked(text);
    setBusy(true);
    setReply('Thinking…');

    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), 16000);
    try {
      const res = await fetch(WORKER_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text, history: historyRef.current }),
        signal: ctl.signal,
      });
      if (!res.ok) throw new Error('status');
      const data = await res.json();
      if (!data.reply) throw new Error('empty');
      historyRef.current = [
        ...historyRef.current,
        { role: 'user' as const, content: text },
        { role: 'assistant' as const, content: data.reply },
      ].slice(-6);
      setReply(data.reply);
    } catch {
      setReply(getFallback(text));
    } finally {
      clearTimeout(timer);
      setBusy(false);
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div data-reveal>
        <p className="contact-kicker">Where it starts</p>
        <h2 className="contact-headline">
          Building something <span className="text-winter-grad">people can&apos;t ignore? So am I.</span>
        </h2>

        <div className="contact-links">
          <a
            href="https://calendly.com/arifinhudaifty/30min"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-chip"
          >
            <Calendar size={14} /> Book a 30-min call
          </a>
          <a href="mailto:arifinhudaifty@gmail.com" className="contact-chip">
            <Mail size={14} /> arifinhudaifty@gmail.com
          </a>
          <a
            href="https://github.com/iftyy1"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-chip"
          >
            <Github size={14} /> GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/arifinhudaifty"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-chip"
          >
            <Linkedin size={14} /> LinkedIn
          </a>
          <a href="resume.pdf" target="_blank" rel="noopener noreferrer" className="contact-chip">
            <FileText size={14} /> Résumé PDF
          </a>
        </div>
      </div>

      <div id="agent" data-reveal>
        <div className="contact-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'enquiry'}
            className={`contact-tab ${mode === 'enquiry' ? 'active' : ''}`}
            onClick={() => setMode('enquiry')}
          >
            Make an enquiry
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'agent'}
            className={`contact-tab ${mode === 'agent' ? 'active' : ''}`}
            onClick={() => setMode('agent')}
          >
            <Sparkles size={12} style={{ display: 'inline', marginRight: 6 }} />
            Ask my AI agent
          </button>
        </div>

        {mode === 'enquiry' ? (
          <form className="enquiry-form" onSubmit={handleEnquirySubmit}>
            <input
              type="text"
              className="enquiry-input"
              placeholder="Full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <input
              type="email"
              className="enquiry-input"
              placeholder="Your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <textarea
              className="enquiry-textarea"
              placeholder="Your message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
            <button type="submit" className="btn-sharp btn-sharp-full" data-magnetic="0.14">
              <span>Send note</span>
              <span className="btn-sharp-icon">
                <ArrowUpRight size={13} />
              </span>
            </button>
          </form>
        ) : (
          <div className="agent-inline">
            <div className="agent-quick-row">
              {AGENT_QUICK_PROMPTS.map((q) => (
                <button
                  key={q}
                  type="button"
                  className="agent-quick-btn"
                  onClick={() => askAgent(q)}
                >
                  {q}
                </button>
              ))}
            </div>

            <div className="agent-reply-box" aria-live="polite">
              <div className="agent-reply-q">{asked}</div>
              <div style={{ whiteSpace: 'pre-line' }}>{reply}</div>
            </div>

            <form
              style={{ display: 'flex', gap: 8 }}
              onSubmit={(e) => {
                e.preventDefault();
                askAgent(prompt);
              }}
            >
              <input
                type="text"
                className="enquiry-input"
                placeholder="Ask anything about Ifty's work…"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                disabled={busy}
              />
              <button type="submit" className="btn-sharp" disabled={busy} style={{ flex: 'none' }}>
                <span>Ask</span>
                <span className="btn-sharp-icon">
                  <ArrowUpRight size={13} />
                </span>
              </button>
            </form>
          </div>
        )}
      </div>
    </section>
  );
};
