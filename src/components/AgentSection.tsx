import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { AGENT_PRESETS } from '../data/portfolio';
import { oceanBridge } from '../state/oceanStore';
import { oceanAudio } from '../utils/audio';

const WORKER_URL = 'https://ifty-chat.leftover-web.workers.dev';

function routeTopic(text: string): number {
  const l = text.toLowerCase();
  if (/role|hire|hiring|job|open|availab|remote|freelance/.test(l)) return 3;
  if (/agent|memory|architect|multi/.test(l)) return 2;
  if (/stack|tech|tool|model|llm|azure|vercel|sdk/.test(l)) return 0;
  if (/ship|built|build|project|product|work|portfolio/.test(l)) return 1;
  return 4;
}

function renderReplyWithLinks(reply: string) {
  return reply.split(/(https?:\/\/[^\s)]+)/).map((part, n) => {
    if (n % 2) {
      const cleaned = part.replace(/[.,]$/, '');
      const label = /calendly/.test(cleaned)
        ? 'calendly.com/arifinhudaifty'
        : cleaned.replace(/^https?:\/\//, '');
      return (
        <a
          key={n}
          href={cleaned}
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: '#F2E3C6', textDecoration: 'underline', fontWeight: 500 }}
        >
          {label}
        </a>
      );
    }
    return <React.Fragment key={n}>{part}</React.Fragment>;
  });
}

interface ChatState {
  activeChip: number | null;
  asked: string;
  lead: string;
  badge: string;
  items: string[];
  liveReply: string | null;
  thinking: boolean;
}

export const AgentSection: React.FC = () => {
  const [state, setState] = useState<ChatState>({
    activeChip: 1,
    asked: AGENT_PRESETS[1].label,
    lead: AGENT_PRESETS[1].lead,
    badge: AGENT_PRESETS[1].badge,
    items: AGENT_PRESETS[1].items,
    liveReply: null,
    thinking: false,
  });

  const [inputVal, setInputVal] = useState('');
  const historyRef = useRef<{ role: 'user' | 'assistant'; content: string }[]>([]);
  const convoRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const pulseFeedback = () => {
    oceanBridge.triggerRipple((Math.random() - 0.5) * 6, -4 + (Math.random() - 0.5) * 4, 0.9);
    oceanAudio.playSonarPing(540);
    if (convoRef.current) {
      convoRef.current.scrollTop = 0;
      gsap.fromTo(
        convoRef.current.children,
        { y: 10, opacity: 0.3 },
        { y: 0, opacity: 1, duration: 0.42, stagger: 0.04, ease: 'power3.out', overwrite: true }
      );
    }
  };

  const showPreset = (index: number, typed?: string) => {
    const p = AGENT_PRESETS[index];
    setState({
      activeChip: index < 4 ? index : null,
      asked: typed || p.label,
      lead: p.lead,
      badge: p.badge,
      items: p.items,
      liveReply: null,
      thinking: false,
    });
    requestAnimationFrame(pulseFeedback);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (state.thinking) return;
    const text = inputVal.trim();
    if (!text) {
      showPreset(((state.activeChip ?? 1) + 1) % 4);
      return;
    }

    setInputVal('');
    setState((prev) => ({
      ...prev,
      activeChip: null,
      asked: text,
      liveReply: null,
      thinking: true,
    }));

    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), 20000);

    try {
      const res = await fetch(WORKER_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text, history: historyRef.current }),
        signal: ctl.signal,
      });
      if (!res.ok) throw new Error(String(res.status));
      const data = await res.json();
      if (!data.reply) throw new Error('empty');

      historyRef.current = [
        ...historyRef.current,
        { role: 'user' as const, content: text },
        { role: 'assistant' as const, content: data.reply },
      ].slice(-6);

      setState({
        activeChip: null,
        asked: text,
        lead: '',
        badge: '',
        items: [],
        liveReply: data.reply,
        thinking: false,
      });
      requestAnimationFrame(pulseFeedback);
    } catch {
      showPreset(routeTopic(text), text);
    } finally {
      clearTimeout(timer);
      setTimeout(() => inputRef.current?.focus({ preventScroll: true }), 10);
    }
  };

  const qChips = [
    { q: 0, label: "What's your stack?", left: 72, top: 112 },
    { q: 1, label: 'What have you shipped?', left: 256, top: 192 },
    { q: 2, label: 'Show me agent work', left: 256, top: 462 },
    { q: 3, label: 'Open to new roles?', left: 72, top: 536 },
  ];

  const mChips = [
    { label: 'HKD 230K+ raised', left: 1128, top: 112, soft: true },
    { label: '500+ users, zero ad spend', left: 944, top: 192, soft: false },
    { label: '+45% engagement with RAG', left: 944, top: 462, soft: false },
    { label: '40% visitor-to-signup', left: 1128, top: 536, soft: true },
  ];

  return (
    <section id="agent" aria-labelledby="agent-h" className="agent-section">
      <div className="section-intro-center">
        <p className="eyebrow eyebrow-center">
          <span className="eyebrow-dot" aria-hidden="true" />
          Live Portfolio Agent
        </p>
        <h2 id="agent-h" className="section-title" data-split="scroll">
          Ask my <em>agent</em> anything
        </h2>
        <p className="section-sub">
          Pick a signal chip or type your own question about my stack, agent architectures, shipped products, or availability.
        </p>
      </div>

      <div className="agent-stage">
        <svg className="wires" aria-hidden="true" viewBox="-120 0 1440 620">
          <path className="wire-base" d="M-120 38 Q160 155 402 252" />
          <path className="wire-base" d="M402 412 Q160 512 -120 608" />
          <path className="wire-base" d="M798 252 Q1040 155 1320 38" />
          <path className="wire-base" d="M798 412 Q1040 512 1320 608" />
          <path className="wire-pulse p1" d="M-120 38 Q160 155 402 252" />
          <path className="wire-pulse p2" d="M-120 608 Q160 512 402 412" />
          <path className="wire-pulse p3" d="M798 252 Q1040 155 1320 38" />
          <path className="wire-pulse p4" d="M798 412 Q1040 512 1320 608" />
          <circle className="wire-node" cx="402" cy="252" r="4.5" />
          <circle className="wire-node" cx="402" cy="412" r="4.5" />
          <circle className="wire-node" cx="798" cy="252" r="4.5" />
          <circle className="wire-node" cx="798" cy="412" r="4.5" />
          <circle className="wire-node" cx="165" cy="154" r="4" />
          <circle className="wire-node" cx="165" cy="502" r="4" />
          <circle className="wire-node" cx="1035" cy="154" r="4" />
          <circle className="wire-node" cx="1035" cy="502" r="4" />
        </svg>

        <div className="chip-group">
          {qChips.map((chip) => (
            <button
              key={chip.q}
              type="button"
              className="chip qchip"
              aria-pressed={state.activeChip === chip.q}
              data-cursor="ASK"
              style={{ left: chip.left, top: chip.top }}
              onClick={() => showPreset(chip.q)}
            >
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18">
                <circle cx="9" cy="9" r="7.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
                <path d="M7 7.2a2 2 0 1 1 2.6 1.9c-.4.2-.6.5-.6.9v.6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                <circle cx="9" cy="12.8" r="0.9" fill="currentColor" />
              </svg>
              {chip.label}
            </button>
          ))}
        </div>

        <div className="agent-card">
          <div className="agent-card-header">
            <div className="agent-avatar">
              <svg aria-hidden="true" width="24" height="24" viewBox="0 0 26 26">
                <circle cx="13" cy="13" r="11" fill="none" stroke="#FFFFFF" strokeWidth="2.4" />
                <circle cx="13" cy="13" r="5.5" fill="none" stroke="#F2E3C6" strokeWidth="2.2" />
                <circle cx="13" cy="13" r="1.8" fill="#FFFFFF" />
              </svg>
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 17, fontWeight: 500 }}>Ifty&apos;s Agent</div>
              <div style={{ fontSize: 13, color: 'var(--ocean-muted)' }}>Answers from my portfolio</div>
            </div>
            <svg aria-hidden="true" width="20" height="6" viewBox="0 0 20 6">
              <circle cx="3" cy="3" r="2.2" fill="#0B3AA4" />
              <circle cx="10" cy="3" r="2.2" fill="#0B3AA4" />
              <circle cx="17" cy="3" r="2.2" fill="#0B3AA4" />
            </svg>
          </div>

          <div className="agent-card-body">
            <div ref={convoRef} aria-live="polite" className="convo" data-lenis-prevent>
              <div className="msg-user">{state.asked}</div>
              <div className="msg-agent">
                <div className="msg-agent-icon">
                  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 26 26">
                    <circle cx="13" cy="13" r="11" fill="none" stroke="#0B3AA4" strokeWidth="2.5" />
                    <circle cx="13" cy="13" r="5.5" fill="none" stroke="#0B3AA4" strokeWidth="2.5" />
                    <circle cx="13" cy="13" r="1.8" fill="#0B3AA4" />
                  </svg>
                </div>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: 15, fontWeight: 500 }}>Ifty&apos;s Agent</div>
                  <div
                    style={{
                      fontSize: 14,
                      lineHeight: 1.46,
                      color: 'var(--ocean-mist)',
                      marginTop: 2,
                      whiteSpace: state.liveReply ? 'pre-line' : undefined,
                    }}
                  >
                    {state.thinking ? (
                      <span className="dots" aria-label="Thinking">
                        <span />
                        <span />
                        <span />
                      </span>
                    ) : state.liveReply ? (
                      renderReplyWithLinks(state.liveReply)
                    ) : (
                      state.lead
                    )}
                  </div>
                </div>
              </div>

              {!state.thinking && !state.liveReply && state.items.length > 0 && (
                <div className="msg-list">
                  <span className="msg-badge">
                    <svg aria-hidden="true" width="14" height="14" viewBox="0 0 18 18">
                      <circle cx="9" cy="9" r="8" fill="#0B3AA4" />
                      <path d="M5.6 9.2l2.3 2.3 4.6-4.8" fill="none" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span>{state.badge}</span>
                  </span>
                  {state.items.map((item, k) => (
                    <div key={k} className="msg-item">
                      {item}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <form id="askform" className={`ask-form ${state.thinking ? 'busy' : ''}`} onSubmit={handleSubmit}>
              <div className="ask-form-label">
                <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12">
                  <path d="M6 0l1.5 4.5L12 6 7.5 7.5 6 12 4.5 7.5 0 6l4.5-1.5z" fill="#0B3AA4" />
                </svg>
                <span>Ask anything about my work</span>
              </div>
              <label htmlFor="ask" className="sr">
                Ask about my work
              </label>
              <div className="askbox">
                <input
                  ref={inputRef}
                  id="ask"
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  placeholder="Ask about my work"
                  autoComplete="off"
                  disabled={state.thinking}
                />
                <button type="submit" className="ask-submit" aria-label="Send" disabled={state.thinking}>
                  <svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14">
                    <path d="M1 7l12-6-4 12-2-5z" fill="#0B3AA4" />
                  </svg>
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="chip-group">
          {mChips.map((chip) => (
            <span
              key={chip.label}
              className={`chip mchip ${chip.soft ? 'mchip-soft' : 'mchip-dark'}`}
              style={{ left: chip.left, top: chip.top }}
            >
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18">
                <circle cx="9" cy="9" r="8" fill={chip.soft ? '#071949' : '#F2E3C6'} />
                <path
                  d="M5.6 9.2l2.3 2.3 4.6-4.8"
                  fill="none"
                  stroke={chip.soft ? '#8AA2DC' : '#0B3AA4'}
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              {chip.label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
