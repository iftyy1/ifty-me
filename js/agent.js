import gsap from 'gsap';

const WORKER_URL = 'https://ifty-chat.leftover-web.workers.dev';

const PRESETS = [
  {
    label: "What's your stack?",
    lead: 'Hosted models, a modern web stack and real billing.',
    badge: 'Stack',
    items: [
      'AI: Azure AI Foundry, OpenRouter, Vercel AI SDK',
      'Web: Next.js, Django, PostgreSQL with pgvector',
      'Payments: Stripe and Airwallex',
    ],
  },
  {
    label: 'What have you shipped?',
    lead: 'Three AI products, each taken from discovery to launch.',
    badge: '3 products',
    items: [
      'Hire-a-Mind: B2B AI hiring platform',
      'Naiyani: agentic research for Amazon sellers',
      'Teachn.io: hybrid AI tutor, 500+ users',
    ],
  },
  {
    label: 'Show me agent work',
    lead: 'Two agentic rebuilds, each in production.',
    badge: 'Agentic',
    items: [
      'Teachn.io: specialist agent hierarchies with memory',
      'Naiyani: multi-model LLMs, tools and connectors',
      'RAG chatbot that lifted engagement 45%',
    ],
  },
  {
    label: 'Open to new roles?',
    lead: 'Yes, with remote teams.',
    badge: 'Available',
    items: [
      'AI Product Manager',
      'AI Product Engineer or Product Engineer',
      'Based in Dhaka, UTC+6',
    ],
  },
  {
    label: '',
    lead: 'I know four topics. Try one of these:',
    badge: 'Try asking',
    items: ["What's your stack?", 'What have you shipped?', 'Show me agent work'],
  },
];

function routeTopic(text) {
  const l = text.toLowerCase();
  if (/role|hire|hiring|job|open|availab|remote|freelance/.test(l)) return 3;
  if (/agent|memory|architect|multi/.test(l)) return 2;
  if (/stack|tech|tool|model|llm|azure|vercel|sdk/.test(l)) return 0;
  if (/ship|built|build|project|product|work|portfolio/.test(l)) return 1;
  return 4;
}

export function initAgent(ocean) {
  const chips = Array.from(document.querySelectorAll('.qchip'));
  const input = document.getElementById('ask');
  const form = document.getElementById('askform');
  const askedEl = document.getElementById('asked');
  const leadEl = document.getElementById('lead');
  const badgeEl = document.getElementById('badge');
  const listEl = document.getElementById('list');
  const convoEl = document.querySelector('.convo');

  if (!form || !input || !askedEl || !leadEl) return;

  let activeIdx = 1;
  let history = [];
  let busy = false;

  function pulseConvo() {
    gsap.fromTo(
      [askedEl, leadEl, listEl],
      { y: 10, opacity: 0.25 },
      { y: 0, opacity: 1, duration: 0.45, stagger: 0.04, ease: 'power3.out', overwrite: true }
    );
    if (ocean) {
      ocean.triggerRipple((Math.random() - 0.5) * 6, -4 + (Math.random() - 0.5) * 4, 0.8);
    }
  }

  function showPreset(i, typed) {
    activeIdx = i;
    const item = PRESETS[i];
    askedEl.textContent = typed || item.label;
    leadEl.textContent = item.lead;
    leadEl.style.whiteSpace = '';
    if (badgeEl) badgeEl.textContent = item.badge;
    for (let k = 0; k < 3; k++) {
      const slot = document.getElementById('item' + k);
      if (slot) slot.textContent = item.items[k] || '';
    }
    if (listEl) listEl.style.display = '';
    if (convoEl) convoEl.scrollTop = 0;

    chips.forEach((c) => {
      const on = Number(c.getAttribute('data-q')) === i;
      c.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    pulseConvo();
  }

  function showLiveReply(question, reply) {
    chips.forEach((c) => c.setAttribute('aria-pressed', 'false'));
    askedEl.textContent = question;
    leadEl.textContent = '';
    leadEl.style.whiteSpace = 'pre-line';

    reply.split(/(https?:\/\/[^\s)]+)/).forEach((part, n) => {
      if (n % 2) {
        const a = document.createElement('a');
        const cleaned = part.replace(/[.,]$/, '');
        a.href = cleaned;
        a.textContent = /calendly/.test(cleaned)
          ? 'calendly.com/arifinhudaifty'
          : cleaned.replace(/^https?:\/\//, '');
        a.target = '_blank';
        a.rel = 'noopener';
        a.style.cssText = 'color:#F2E3C6;text-decoration:underline;font-weight:500';
        leadEl.appendChild(a);
      } else {
        leadEl.appendChild(document.createTextNode(part));
      }
    });

    if (listEl) listEl.style.display = 'none';
    if (convoEl) convoEl.scrollTop = 0;
    pulseConvo();
  }

  chips.forEach((c) => {
    c.addEventListener('click', () => {
      showPreset(Number(c.getAttribute('data-q')));
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (busy) return;
    const text = input.value.trim();
    if (!text) {
      showPreset((activeIdx + 1) % 4);
      return;
    }
    input.value = '';

    if (!WORKER_URL) {
      showPreset(routeTopic(text), text);
      return;
    }

    busy = true;
    form.classList.add('busy');
    input.disabled = true;
    chips.forEach((c) => c.setAttribute('aria-pressed', 'false'));
    askedEl.textContent = text;
    leadEl.innerHTML =
      '<span class="dots" aria-label="Thinking"><span></span><span></span><span></span></span>';
    if (listEl) listEl.style.display = 'none';

    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), 20000);

    fetch(WORKER_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: text, history }),
      signal: ctl.signal,
    })
      .then((r) => {
        if (!r.ok) throw new Error(String(r.status));
        return r.json();
      })
      .then((d) => {
        if (!d.reply) throw new Error('empty');
        showLiveReply(text, d.reply);
        history.push({ role: 'user', content: text }, { role: 'assistant', content: d.reply });
        history = history.slice(-6);
      })
      .catch(() => {
        showPreset(routeTopic(text), text);
      })
      .finally(() => {
        clearTimeout(timer);
        busy = false;
        form.classList.remove('busy');
        input.disabled = false;
        input.focus({ preventScroll: true });
      });
  });

  // Live Dhaka local time ticker
  function tickDhakaClock() {
    const el = document.getElementById('dhaka');
    if (!el) return;
    try {
      el.textContent = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Dhaka',
        hour: 'numeric',
        minute: '2-digit',
      }).format(new Date());
    } catch {
      el.textContent = 'UTC+6';
    }
  }
  tickDhakaClock();
  setInterval(tickDhakaClock, 30000);
}
