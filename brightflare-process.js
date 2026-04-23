/**
 * BrightFlare — Pentesting+ as a Service Process Graphic
 * Self-contained, drop-in component.
 *
 * Usage:
 *   <div id="bf-process"></div>
 *   <script src="brightflare-process.js"></script>
 *   // auto-mounts into #bf-process, or:
 *   BrightFlareProcess.mount(document.querySelector('#my-container'));
 */
(function () {
  'use strict';

  // ---------- Data (all textual content preserved) ----------
  const FRAME_TOP_LABEL = 'Pentesting+ as a Service';
  const FRAME_TOP_LEFT = 'Zugriff gewährt';
  const FRAME_TOP_RIGHT = 'Zugriff entzogen';
  const FRAME_BOTTOM_LABEL = 'Datenaufzeichnung';

  const PHASES = [
    {
      num: '01',
      title: 'Pre-Engagement',
      artifacts: ['Scoping Gespräch', 'GHV/NDA'],
      icon: 'handshake',
    },
    {
      num: '02',
      title: 'Intelligence Gathering',
      artifacts: ['Zielinformation', 'Passive Informations\u00ADsammlung'],
      icon: 'radar',
    },
    {
      num: '03',
      title: 'Threat Modeling',
      artifacts: ['Angriffsplanung', 'LoA/Freigabe', 'Angriffsmodell'],
      icon: 'threat',
    },
    {
      num: '04',
      title: 'Vulnerability Analysis',
      artifacts: ['Start\u00ADbenachrichtigung', 'Aktive Informations\u00ADsammlung'],
      icon: 'scan',
    },
    {
      num: '05',
      title: 'Exploitation',
      artifacts: [],
      icon: 'exploit',
    },
    {
      num: '06',
      title: 'Post-Exploitation',
      artifacts: ['Dokumentation', 'Bereinigung'],
      icon: 'cleanup',
    },
    {
      num: '07',
      title: 'Debriefing and Reporting',
      artifacts: ['Debriefing', 'Prüfbericht'],
      icon: 'report',
    },
  ];

  // ---------- Icons (modern line/stroke) ----------
  const ICONS = {
    handshake: `
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M6 20l6-6h9l4 4 4-4h9l6 6v8l-6 6h-4"/>
        <path d="M28 34l-3 3a2.5 2.5 0 01-3.5-3.5l1-1"/>
        <path d="M24 32l-3 3a2.5 2.5 0 01-3.5-3.5l3-3a2.5 2.5 0 013.5 3.5z"/>
        <path d="M20 28l-3 3a2.5 2.5 0 01-3.5-3.5l3-3a2.5 2.5 0 013.5 3.5z"/>
        <path d="M16 24l-2 2a2.5 2.5 0 01-3.5-3.5l2-2"/>
        <path d="M28 18l4 4"/>
      </svg>`,
    radar: `
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="24" cy="24" r="18"/>
        <circle cx="24" cy="24" r="12"/>
        <circle cx="24" cy="24" r="6"/>
        <path d="M24 24l13-13"/>
        <circle cx="37" cy="11" r="2" fill="currentColor" stroke="none"/>
      </svg>`,
    threat: `
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M24 6l16 6v10c0 10-7 17-16 20-9-3-16-10-16-20V12l16-6z"/>
        <path d="M24 18v8"/>
        <circle cx="24" cy="31" r="1.2" fill="currentColor" stroke="none"/>
      </svg>`,
    scan: `
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M8 14V10a2 2 0 012-2h4"/>
        <path d="M34 8h4a2 2 0 012 2v4"/>
        <path d="M40 34v4a2 2 0 01-2 2h-4"/>
        <path d="M14 40h-4a2 2 0 01-2-2v-4"/>
        <path d="M8 24h32"/>
        <path d="M14 18l4 4-4 4"/>
        <path d="M34 18l-4 4 4 4"/>
      </svg>`,
    exploit: `
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M8 14h32v22a4 4 0 01-4 4H12a4 4 0 01-4-4V14z"/>
        <path d="M8 14V10a2 2 0 012-2h28a2 2 0 012 2v4"/>
        <path d="M18 24l-4 4 4 4"/>
        <path d="M30 24l4 4-4 4"/>
        <path d="M26 22l-4 12"/>
      </svg>`,
    cleanup: `
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M12 6h18l8 8v22a4 4 0 01-4 4H12a4 4 0 01-4-4V10a4 4 0 014-4z"/>
        <path d="M30 6v8h8"/>
        <path d="M16 22h12"/>
        <path d="M16 28h16"/>
        <path d="M16 34h8"/>
      </svg>`,
    report: `
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M8 10h32v22H8z"/>
        <path d="M4 38h40"/>
        <path d="M14 26l6-6 4 4 8-10"/>
        <path d="M28 14h4v4"/>
      </svg>`,
    lockOpen: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
        <rect x="4" y="11" width="16" height="10" rx="2"/>
        <path d="M8 11V7a4 4 0 018-4"/>
      </svg>`,
    lockClosed: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
        <rect x="4" y="11" width="16" height="10" rx="2"/>
        <path d="M8 11V7a4 4 0 018 0v4"/>
      </svg>`,
    database: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
        <ellipse cx="12" cy="5" rx="8" ry="3"/>
        <path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/>
        <path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>
      </svg>`,
  };

  // ---------- Styles ----------
  const CSS = `
    :host, .bf-root {
      --bf-bg: #1B1718;
      --bf-bg-2: #231E1F;
      --bf-surface: #272122;
      --bf-border: rgba(255, 255, 255, 0.08);
      --bf-border-strong: rgba(255, 255, 255, 0.14);
      --bf-text: #F6F5F2;
      --bf-text-dim: #A8A4A2;
      --bf-text-faint: #73706E;
      --bf-orange: #FF5E00;
      --bf-orange-soft: #FF7A01;
      --bf-orange-super: #FFBE99;
      --bf-font: 'Manrope', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif;
      --bf-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;

      display: block;
      color: var(--bf-text);
      font-family: var(--bf-font);
      font-feature-settings: "ss01", "cv11";
      -webkit-font-smoothing: antialiased;
      box-sizing: border-box;
    }
    *, *::before, *::after { box-sizing: border-box; }

    .bf-wrap {
      position: relative;
      background: radial-gradient(120% 80% at 10% 0%, rgba(255, 94, 0, 0.08), transparent 55%),
                  radial-gradient(100% 70% at 95% 100%, rgba(255, 94, 0, 0.06), transparent 60%),
                  var(--bf-bg);
      border: 1px solid var(--bf-border);
      border-radius: 24px;
      padding: 48px 40px 56px;
      overflow: hidden;
    }

    /* Header */
    .bf-header {
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      gap: 24px;
      margin-bottom: 36px;
      flex-wrap: wrap;
    }
    .bf-eyebrow {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      font-family: var(--bf-mono);
      font-size: 11px;
      letter-spacing: 0.18em;
      text-transform: uppercase;
      color: var(--bf-orange);
      padding: 6px 12px;
      border: 1px solid rgba(255, 94, 0, 0.3);
      border-radius: 999px;
      background: rgba(255, 94, 0, 0.06);
    }
    .bf-eyebrow::before {
      content: "";
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: var(--bf-orange);
      box-shadow: 0 0 12px var(--bf-orange);
    }
    .bf-title {
      font-size: 28px;
      font-weight: 600;
      letter-spacing: -0.02em;
      margin: 12px 0 0;
      line-height: 1.2;
      max-width: 680px;
    }
    .bf-title em {
      font-style: normal;
      color: var(--bf-orange);
    }
    .bf-replay {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      background: transparent;
      color: var(--bf-text-dim);
      border: 1px solid var(--bf-border-strong);
      border-radius: 999px;
      padding: 8px 14px;
      font-family: var(--bf-mono);
      font-size: 11px;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      cursor: pointer;
      transition: color .2s ease, border-color .2s ease, background .2s ease;
    }
    .bf-replay:hover {
      color: var(--bf-orange);
      border-color: rgba(255, 94, 0, 0.5);
      background: rgba(255, 94, 0, 0.06);
    }
    .bf-replay svg {
      width: 14px;
      height: 14px;
    }

    /* Access frame labels */
    .bf-access-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 24px;
      margin: 8px 0 20px;
      padding: 0 12px;
      opacity: 0;
      transform: translateY(-4px);
      transition: opacity .6s ease, transform .6s ease;
    }
    .bf-wrap.is-in .bf-access-bar { opacity: 1; transform: none; }

    .bf-access-tag {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-family: var(--bf-mono);
      font-size: 11px;
      letter-spacing: 0.08em;
      color: var(--bf-text-dim);
      padding: 6px 10px;
      border: 1px dashed var(--bf-border-strong);
      border-radius: 8px;
      background: rgba(255,255,255,0.02);
    }
    .bf-access-tag svg {
      width: 13px;
      height: 13px;
      color: var(--bf-orange-soft);
    }
    .bf-access-center {
      flex: 1;
      height: 1px;
      border-top: 1px dashed var(--bf-border-strong);
      position: relative;
      min-width: 40px;
    }
    .bf-access-center span {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      background: var(--bf-bg);
      padding: 4px 14px;
      font-family: var(--bf-mono);
      font-size: 10px;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: var(--bf-text);
      border: 1px solid var(--bf-border-strong);
      border-radius: 999px;
      white-space: nowrap;
    }

    /* Phases grid */
    .bf-track {
      position: relative;
    }
    .bf-phases {
      display: grid;
      grid-template-columns: repeat(7, minmax(0, 1fr));
      gap: 14px;
      position: relative;
      z-index: 1;
    }

    /* connector line behind cards */
    .bf-track::before {
      content: "";
      position: absolute;
      left: 24px;
      right: 24px;
      top: 40px;
      height: 1px;
      background: linear-gradient(90deg,
        transparent 0%,
        rgba(255, 94, 0, 0.0) 2%,
        rgba(255, 94, 0, 0.35) 8%,
        rgba(255, 94, 0, 0.6) 50%,
        rgba(255, 94, 0, 0.35) 92%,
        rgba(255, 94, 0, 0.0) 98%,
        transparent 100%);
      z-index: 0;
      transform-origin: left center;
      transform: scaleX(0);
      transition: transform 1.8s cubic-bezier(.4,.1,.2,1);
    }
    .bf-wrap.is-in .bf-track::before { transform: scaleX(1); }

    /* traveling pulse */
    .bf-track::after {
      content: "";
      position: absolute;
      top: 39px;
      left: 24px;
      width: 72px;
      height: 3px;
      border-radius: 3px;
      background: linear-gradient(90deg, transparent, var(--bf-orange) 40%, var(--bf-orange-super) 60%, transparent);
      filter: blur(0.3px);
      opacity: 0;
      z-index: 2;
      pointer-events: none;
    }
    .bf-wrap.is-in .bf-track::after {
      animation: bf-pulse 3.8s 1.8s cubic-bezier(.55,.1,.45,.9) infinite;
    }
    @keyframes bf-pulse {
      0%   { left: 24px; opacity: 0; }
      10%  { opacity: 1; }
      90%  { opacity: 1; }
      100% { left: calc(100% - 96px); opacity: 0; }
    }

    .bf-phase {
      position: relative;
      display: flex;
      flex-direction: column;
      gap: 12px;
      padding: 14px 12px 16px;
      border-radius: 14px;
      background: linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0) 60%);
      border: 1px solid var(--bf-border);
      transition: border-color .3s ease, background .3s ease, transform .3s ease;
      opacity: 0;
      transform: translateY(12px);
    }
    .bf-phase.is-in {
      animation: bf-rise .7s cubic-bezier(.2,.7,.2,1) forwards;
    }
    @keyframes bf-rise {
      to { opacity: 1; transform: translateY(0); }
    }
    .bf-phase:hover {
      border-color: rgba(255, 94, 0, 0.4);
      background: linear-gradient(180deg, rgba(255, 94, 0, 0.05), rgba(255,255,255,0) 70%);
      transform: translateY(-2px);
    }

    .bf-phase-head {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .bf-num {
      font-family: var(--bf-mono);
      font-size: 10.5px;
      letter-spacing: 0.14em;
      color: var(--bf-orange);
      padding: 4px 8px;
      border: 1px solid rgba(255, 94, 0, 0.35);
      border-radius: 6px;
      background: rgba(255, 94, 0, 0.08);
      line-height: 1;
    }
    .bf-node {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: var(--bf-surface);
      border: 1.5px solid var(--bf-orange);
      margin-left: auto;
      position: relative;
      flex-shrink: 0;
    }
    .bf-phase.is-in .bf-node::after {
      content: "";
      position: absolute;
      inset: -4px;
      border-radius: 50%;
      border: 1px solid var(--bf-orange);
      opacity: 0;
      animation: bf-ping 2.4s ease-out infinite;
    }
    @keyframes bf-ping {
      0% { opacity: .8; transform: scale(.8); }
      100% { opacity: 0; transform: scale(2); }
    }

    .bf-icon {
      width: 44px;
      height: 44px;
      border-radius: 10px;
      display: grid;
      place-items: center;
      background: radial-gradient(circle at 30% 20%, rgba(255, 122, 1, 0.18), rgba(255, 94, 0, 0.04) 70%);
      border: 1px solid rgba(255, 94, 0, 0.2);
      color: var(--bf-orange-soft);
      flex-shrink: 0;
    }
    .bf-icon svg {
      width: 26px;
      height: 26px;
      display: block;
    }

    .bf-phase-title {
      font-size: 14.5px;
      font-weight: 600;
      letter-spacing: -0.01em;
      line-height: 1.25;
      color: var(--bf-text);
      margin: 2px 0 0;
      min-height: 36px;
      text-wrap: balance;
    }
    .bf-artifacts {
      list-style: none;
      margin: 0;
      padding: 0;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .bf-artifact {
      display: flex;
      align-items: flex-start;
      gap: 6px;
      font-size: 11.5px;
      line-height: 1.35;
      color: var(--bf-text-dim);
      font-family: var(--bf-mono);
      letter-spacing: -0.005em;
      hyphens: auto;
      word-break: break-word;
    }
    .bf-artifact::before {
      content: "";
      width: 3px;
      height: 3px;
      margin-top: 7px;
      border-radius: 50%;
      background: var(--bf-orange);
      flex-shrink: 0;
    }
    .bf-empty-note {
      font-family: var(--bf-mono);
      font-size: 10.5px;
      letter-spacing: 0.06em;
      color: var(--bf-text-faint);
      text-transform: uppercase;
    }

    /* Bottom data bar */
    .bf-data-bar {
      display: flex;
      align-items: center;
      gap: 16px;
      margin-top: 28px;
      padding: 12px 18px;
      border: 1px dashed var(--bf-border-strong);
      border-radius: 12px;
      background: rgba(255,255,255,0.015);
      opacity: 0;
      transform: translateY(6px);
      transition: opacity .6s ease .4s, transform .6s ease .4s;
    }
    .bf-wrap.is-in .bf-data-bar { opacity: 1; transform: none; }
    .bf-data-bar svg {
      width: 16px;
      height: 16px;
      color: var(--bf-orange-soft);
      flex-shrink: 0;
    }
    .bf-data-label {
      font-family: var(--bf-mono);
      font-size: 11px;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: var(--bf-text);
    }
    .bf-data-track {
      flex: 1;
      height: 1px;
      background: linear-gradient(90deg, rgba(255, 94, 0, 0.4), rgba(255, 94, 0, 0.1), rgba(255, 94, 0, 0.4));
      position: relative;
      overflow: hidden;
      min-width: 40px;
    }
    .bf-data-track::after {
      content: "";
      position: absolute;
      top: -1px;
      left: 0;
      height: 3px;
      width: 40px;
      background: linear-gradient(90deg, transparent, var(--bf-orange), transparent);
      animation: bf-data-flow 3s linear infinite;
    }
    @keyframes bf-data-flow {
      0% { transform: translateX(-100%); }
      100% { transform: translateX(calc(100vw)); }
    }
    .bf-data-meta {
      font-family: var(--bf-mono);
      font-size: 10.5px;
      color: var(--bf-text-faint);
      letter-spacing: 0.08em;
    }

    /* ==== Breakpoints ==== */

    /* Tablet */
    @media (max-width: 1100px) {
      .bf-wrap { padding: 40px 28px 44px; }
      .bf-phases { grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; }
      .bf-track::before, .bf-track::after { display: none; }
      .bf-phase-title { min-height: 0; }
      .bf-title { font-size: 26px; }
    }

    /* Mobile landscape */
    @media (max-width: 820px) {
      .bf-phases { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .bf-access-center span { font-size: 9px; padding: 3px 10px; }
    }

    /* Mobile portrait */
    @media (max-width: 520px) {
      .bf-wrap {
        padding: 28px 18px 32px;
        border-radius: 18px;
      }
      .bf-header { gap: 12px; margin-bottom: 24px; }
      .bf-title { font-size: 20px; }
      .bf-phases { grid-template-columns: 1fr; gap: 10px; }
      .bf-phase {
        flex-direction: row;
        flex-wrap: wrap;
        align-items: center;
        padding: 14px;
      }
      .bf-phase-head { order: 1; flex: 1; }
      .bf-icon { order: 0; }
      .bf-phase-title {
        order: 2;
        width: 100%;
        min-height: 0;
        margin: 2px 0 0;
      }
      .bf-artifacts {
        order: 3;
        width: 100%;
        padding-top: 4px;
        border-top: 1px dashed var(--bf-border);
        margin-top: 2px;
        padding-top: 10px;
      }
      .bf-node { margin-left: 0; }
      .bf-access-bar { flex-wrap: wrap; gap: 8px; }
      .bf-access-center { display: none; }
      .bf-access-tag { font-size: 10px; }
      .bf-data-bar { padding: 10px 14px; gap: 10px; }
      .bf-data-meta { display: none; }
    }

    @media (prefers-reduced-motion: reduce) {
      .bf-phase, .bf-track::before, .bf-track::after,
      .bf-data-track::after, .bf-access-bar, .bf-data-bar {
        animation: none !important;
        transition: none !important;
        opacity: 1 !important;
        transform: none !important;
      }
    }
  `;

  // ---------- HTML builder ----------
  function buildHTML() {
    const phasesHTML = PHASES.map((p, i) => {
      const artifactsHTML = p.artifacts.length
        ? `<ul class="bf-artifacts">${p.artifacts
            .map((a) => `<li class="bf-artifact">${a}</li>`)
            .join('')}</ul>`
        : `<div class="bf-empty-note">Kernphase</div>`;
      return `
        <div class="bf-phase" data-index="${i}" style="--bf-delay: ${i * 110}ms">
          <div class="bf-phase-head">
            <span class="bf-num">${p.num}</span>
            <span class="bf-icon" aria-hidden="true">${ICONS[p.icon]}</span>
            <span class="bf-node" aria-hidden="true"></span>
          </div>
          <h3 class="bf-phase-title">${p.title}</h3>
          ${artifactsHTML}
        </div>`;
    }).join('');

    return `
      <div class="bf-wrap" role="group" aria-label="Pentesting+ as a Service — Prozess">
        <header class="bf-header">
          <div>
            <span class="bf-eyebrow">${FRAME_TOP_LABEL}</span>
            <h2 class="bf-title">Unser systematischer Ansatz stellt eine <em>effektive und sorgfältige</em> Ausführung sicher — bei jeder Inspektion.</h2>
          </div>
          <button class="bf-replay" type="button" aria-label="Animation neu starten">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <path d="M3 12a9 9 0 019-9 9 9 0 017.5 4"/>
              <path d="M20 3v5h-5"/>
              <path d="M21 12a9 9 0 01-9 9 9 9 0 01-7.5-4"/>
              <path d="M4 21v-5h5"/>
            </svg>
            Replay
          </button>
        </header>

        <div class="bf-access-bar" aria-hidden="true">
          <span class="bf-access-tag">${ICONS.lockOpen} ${FRAME_TOP_LEFT}</span>
          <span class="bf-access-center"><span>${FRAME_TOP_LABEL}</span></span>
          <span class="bf-access-tag">${ICONS.lockClosed} ${FRAME_TOP_RIGHT}</span>
        </div>

        <div class="bf-track">
          <div class="bf-phases">${phasesHTML}</div>
        </div>

        <div class="bf-data-bar" aria-hidden="true">
          ${ICONS.database}
          <span class="bf-data-label">${FRAME_BOTTOM_LABEL}</span>
          <span class="bf-data-track"></span>
          <span class="bf-data-meta">kontinuierlich // ende-zu-ende</span>
        </div>
      </div>
    `;
  }

  // ---------- Mount logic ----------
  function mount(host) {
    if (!host) return;
    if (host.__bfMounted) return;
    host.__bfMounted = true;

    // Use shadow DOM when possible for style isolation
    let root;
    try {
      root = host.attachShadow ? host.attachShadow({ mode: 'open' }) : host;
    } catch (_) {
      root = host;
    }

    // Google Font (loaded once per document)
    ensureFont();

    const style = document.createElement('style');
    style.textContent = CSS;
    root.appendChild(style);

    const container = document.createElement('div');
    container.className = 'bf-root';
    container.innerHTML = buildHTML();
    root.appendChild(container);

    const wrap = container.querySelector('.bf-wrap');
    const phases = container.querySelectorAll('.bf-phase');
    const replayBtn = container.querySelector('.bf-replay');

    function runAnimation() {
      wrap.classList.remove('is-in');
      phases.forEach((el) => {
        el.classList.remove('is-in');
        // reflow
        void el.offsetWidth;
      });

      requestAnimationFrame(() => {
        wrap.classList.add('is-in');
        phases.forEach((el, i) => {
          setTimeout(() => el.classList.add('is-in'), 180 + i * 110);
        });
      });
    }

    replayBtn.addEventListener('click', runAnimation);

    // IntersectionObserver: play on first entry
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              runAnimation();
              io.disconnect();
            }
          });
        },
        { threshold: 0.18 }
      );
      io.observe(host);
    } else {
      runAnimation();
    }
  }

  function ensureFont() {
    if (document.getElementById('bf-font-link')) return;
    const preconnect1 = document.createElement('link');
    preconnect1.rel = 'preconnect';
    preconnect1.href = 'https://fonts.googleapis.com';
    const preconnect2 = document.createElement('link');
    preconnect2.rel = 'preconnect';
    preconnect2.href = 'https://fonts.gstatic.com';
    preconnect2.crossOrigin = 'anonymous';
    const link = document.createElement('link');
    link.id = 'bf-font-link';
    link.rel = 'stylesheet';
    link.href =
      'https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap';
    document.head.appendChild(preconnect1);
    document.head.appendChild(preconnect2);
    document.head.appendChild(link);
  }

  // Auto-mount into #bf-process if present
  function autoMount() {
    const hosts = document.querySelectorAll('[data-bf-process], #bf-process');
    hosts.forEach(mount);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', autoMount);
  } else {
    autoMount();
  }

  // Export
  window.BrightFlareProcess = { mount };
})();
