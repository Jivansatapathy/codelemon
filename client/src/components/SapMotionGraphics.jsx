/* Motion graphics & interactive enterprise UI components for the SAP Consulting & Training page */
import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

export function SapHeroBackdrop() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.matchMedia('(max-width: 767px)').matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    const pointer = { x: -9999, y: -9999, active: false };

    const gridSpacing = isMobile ? 54 : 68;
    const packets = [];

    const initPackets = () => {
      packets.length = 0;
      const count = isMobile ? 5 : 12;
      for (let i = 0; i < count; i += 1) {
        const horizontal = i % 2 === 0;
        packets.push({
          horizontal,
          lane: Math.floor(Math.random() * 14) + 1,
          pos: Math.random() * 1400,
          speed: (0.45 + Math.random() * 0.65) * (i % 3 === 0 ? -1 : 1),
          length: 48 + Math.random() * 64,
        });
      }
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      // Subtle architectural grid
      ctx.lineWidth = 1;
      ctx.strokeStyle = 'rgba(66, 114, 99, 0.11)';
      for (let x = 0; x <= width; x += gridSpacing) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y <= height; y += gridSpacing) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Grid intersection nodes (illuminated near pointer)
      for (let x = gridSpacing; x < width; x += gridSpacing) {
        for (let y = gridSpacing; y < height; y += gridSpacing) {
          let alpha = 0.18;
          let radius = 1.4;
          if (pointer.active) {
            const dx = x - pointer.x;
            const dy = y - pointer.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 190) {
              const boost = 1 - dist / 190;
              alpha = 0.18 + boost * 0.65;
              radius = 1.4 + boost * 2.1;
            }
          }
          ctx.fillStyle = `rgba(19, 44, 57, ${alpha})`;
          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Flowing enterprise data signal traces
      for (const p of packets) {
        if (p.horizontal) {
          const y = (p.lane * gridSpacing) % Math.max(height - gridSpacing, gridSpacing);
          if (!reducedMotion) {
            p.pos += p.speed;
            if (p.pos > width + p.length) p.pos = -p.length;
            if (p.pos < -p.length) p.pos = width + p.length;
          }
          const grad = ctx.createLinearGradient(p.pos - p.length, y, p.pos, y);
          grad.addColorStop(0, 'rgba(66, 114, 99, 0)');
          grad.addColorStop(0.7, 'rgba(66, 114, 99, 0.42)');
          grad.addColorStop(1, 'rgba(19, 44, 57, 0.85)');
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(p.pos - p.length, y);
          ctx.lineTo(p.pos, y);
          ctx.stroke();

          ctx.fillStyle = '#427263';
          ctx.beginPath();
          ctx.arc(p.pos, y, 2.3, 0, Math.PI * 2);
          ctx.fill();
        } else {
          const x = (p.lane * gridSpacing) % Math.max(width - gridSpacing, gridSpacing);
          if (!reducedMotion) {
            p.pos += p.speed;
            if (p.pos > height + p.length) p.pos = -p.length;
            if (p.pos < -p.length) p.pos = height + p.length;
          }
          const grad = ctx.createLinearGradient(x, p.pos - p.length, x, p.pos);
          grad.addColorStop(0, 'rgba(66, 114, 99, 0)');
          grad.addColorStop(0.75, 'rgba(66, 114, 99, 0.35)');
          grad.addColorStop(1, 'rgba(19, 44, 57, 0.78)');
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(x, p.pos - p.length);
          ctx.lineTo(x, p.pos);
          ctx.stroke();
        }
      }

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    const onPointerMove = (e) => {
      if (isMobile) return;
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = pointer.y >= 0 && pointer.y <= rect.height;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    resize();
    initPackets();
    drawFrame();

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    canvas.parentElement?.addEventListener('pointerleave', onPointerLeave);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      canvas.parentElement?.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return (
    <div className="sap-hero-backdrop" aria-hidden="true">
      <canvas ref={canvasRef} className="sap-hero-canvas" />
      <div className="sap-hero-spotlight" />
    </div>
  );
}

const heroTracks = [
  {
    id: 'consulting',
    tag: 'SAP Consulting',
    title: 'Implementation & Landscape Architecture',
    detail: 'DEV → QAS → PRD deployment, configuration & technical handover',
    badge: 'India • USA • Global',
  },
  {
    id: 'support',
    tag: 'BASIS & Ops',
    title: 'Application, Migration & L1–L3 Support',
    detail: 'TMS administration, kernel upgrades, system copy & SLA monitoring',
    badge: '99.9% SLA Focus',
  },
  {
    id: 'training',
    tag: 'Fresher & Pro',
    title: 'Corporate Training & 3-Stage Program',
    detail: 'BASIS, FICO, MM, SD, ABAP, HANA, S/4HANA & supervised practice',
    badge: '3-Stage Path',
  },
];

export function SapHeroVisualStage({ image }) {
  const [activeTrack, setActiveTrack] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || paused) return undefined;
    const timer = window.setInterval(() => {
      setActiveTrack((prev) => (prev + 1) % heroTracks.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [paused]);

  const current = heroTracks[activeTrack];

  return (
    <div
      className="sap-hero-stage-card"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="sap-hero-media-wrap">
        <figure className="sap-hero-figure">
          <img
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            fetchPriority="high"
          />
        </figure>
        <div className="sap-hero-scrim" aria-hidden="true" />
        <div className="sap-hero-hud-top" aria-hidden="true">
          <span className="sap-hud-pulse" />
          <span className="sap-hud-label">Enterprise SAP Ecosystem</span>
          <span className="sap-hud-badge">{current.badge}</span>
        </div>
      </div>

      <div className="sap-hero-deck">
        <div className="sap-hero-deck-tabs" role="tablist" aria-label="SAP solution pillars">
          {heroTracks.map((track, idx) => (
            <button
              key={track.id}
              type="button"
              role="tab"
              aria-selected={activeTrack === idx}
              className={`sap-deck-tab ${activeTrack === idx ? 'is-active' : ''}`}
              onClick={() => setActiveTrack(idx)}
            >
              <span>0{idx + 1}</span>
              <strong>{track.tag}</strong>
            </button>
          ))}
        </div>

        <div className="sap-hero-deck-body" key={current.id}>
          <div className="sap-deck-copy">
            <strong>{current.title}</strong>
            <span>{current.detail}</span>
          </div>
          <svg className="sap-deck-signal" viewBox="0 0 110 34" aria-hidden="true">
            <path
              className="sap-deck-wave"
              d="M2 24 C 18 24, 24 8, 40 16 C 54 23, 66 6, 82 14 C 94 20, 100 10, 108 8"
              fill="none"
              stroke="#bfe5d3"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx="108" cy="8" r="3" fill="#bfe5d3" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function ImplementationDiagram({ current }) {
  return (
    <svg
      className="sap-arch-svg"
      viewBox="0 0 640 250"
      role="img"
      aria-label={`${current.title} landscape deployment flow`}
    >
      <defs>
        <linearGradient id="sap-step-beam" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#7fa299" stopOpacity="0.25" />
          <stop offset="50%" stopColor="#bfe5d3" stopOpacity="1" />
          <stop offset="100%" stopColor="#7fa299" stopOpacity="0.25" />
        </linearGradient>
      </defs>

      {/* Stepped Landscape Progression Baseline */}
      <line x1="68" y1="184" x2="572" y2="184" className="sap-arch-track" />
      <line x1="68" y1="184" x2="572" y2="184" className="sap-arch-pulse-line sap-arch-pulse-line--1" stroke="url(#sap-step-beam)" />

      {/* 4 Ascending Architecture Tiers: BLUEPRINT -> DEV -> QAS -> PRD */}
      {[
        { code: 'PLAN', title: 'Blueprint', sub: 'Scope & Infra', x: 32, y: 96, h: 76, delay: '0s' },
        { code: 'DEV', title: 'Configure', sub: 'Build & Setup', x: 184, y: 76, h: 96, delay: '0.1s' },
        { code: 'QAS', title: 'Validate', sub: 'QA Alignment', x: 336, y: 56, h: 116, delay: '0.2s' },
        { code: 'PRD', title: 'Go-Live', sub: 'Handover', x: 488, y: 36, h: 136, delay: '0.3s', highlight: true },
      ].map((tier, idx) => (
        <g
          key={tier.code}
          transform={`translate(${tier.x}, ${tier.y})`}
          className="sap-tier-col"
          style={{ '--tier-delay': tier.delay }}
        >
          <rect
            width="120"
            height={tier.h}
            rx="10"
            className={`sap-tier-box ${tier.highlight ? 'is-prd' : ''}`}
          />
          <rect x="12" y="12" width="48" height="20" rx="5" className="sap-arch-lane-pill" />
          <text x="36" y="25.5" textAnchor="middle" className="sap-arch-lane-code">{tier.code}</text>
          <text x="12" y="50" className="sap-arch-lane-title">{tier.title}</text>
          <text x="12" y="66" className="sap-arch-lane-sub">{tier.sub}</text>
          <circle cx="60" cy={tier.h + 12} r="5" className={tier.highlight ? 'sap-tier-dot is-prd' : 'sap-tier-dot'} />
          {idx < 3 && (
            <path
              d={`M 120 ${Math.min(38, tier.h / 2)} L 152 ${Math.min(38, tier.h / 2) - 18}`}
              className="sap-tier-connector"
              fill="none"
            />
          )}
        </g>
      ))}

      {/* Traveling transport capsule across baseline */}
      <circle r="4.5" cy="184" className="sap-transport-orb">
        <animateMotion dur="3.4s" repeatCount="indefinite" path="M 92 0 L 548 0" />
      </circle>

      <text x="32" y="224" className="sap-diagram-foot">LANDSCAPE TRANSPORT SEQUENCE · DEV → QAS → PRD HANDOVER</text>
    </svg>
  );
}

function ApplicationSupportDiagram({ current }) {
  return (
    <svg
      className="sap-arch-svg"
      viewBox="0 0 640 250"
      role="img"
      aria-label={`${current.title} BASIS radar and system health monitor`}
    >
      <defs>
        <radialGradient id="sap-radar-grad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#bfe5d3" stopOpacity="0.28" />
          <stop offset="70%" stopColor="#427263" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#10252f" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Left Radar / Orbital BASIS Ring */}
      <g transform="translate(152, 125)">
        <circle r="92" fill="url(#sap-radar-grad)" />
        <circle r="86" fill="none" stroke="#2c4e5c" strokeDasharray="3 5" />
        <circle r="58" fill="none" stroke="#3b6373" />
        <circle r="30" fill="#173847" stroke="#bfe5d3" strokeWidth="1.8" />
        <text y="-2" textAnchor="middle" className="sap-arch-core-code">BASIS</text>
        <text y="12" textAnchor="middle" className="sap-arch-core-sub">LIVE OPS</text>

        {/* Rotating sweep arm */}
        <g className="sap-radar-sweep">
          <line x1="0" y1="0" x2="84" y2="0" stroke="#bfe5d3" strokeWidth="1.8" strokeOpacity="0.85" />
          <circle cx="84" cy="0" r="3.5" fill="#bfe5d3" />
        </g>

        {/* Orbital Control Nodes */}
        <g transform="translate(-62, -62)" className="sap-orbit-pill">
          <rect width="62" height="22" rx="6" className="sap-arch-lane-box" />
          <text x="31" y="15" textAnchor="middle" className="sap-arch-lane-code">TMS</text>
        </g>
        <g transform="translate(22, -74)" className="sap-orbit-pill">
          <rect width="68" height="22" rx="6" className="sap-arch-lane-box" />
          <text x="34" y="15" textAnchor="middle" className="sap-arch-lane-code">KERNEL</text>
        </g>
        <g transform="translate(-76, 44)" className="sap-orbit-pill">
          <rect width="74" height="22" rx="6" className="sap-arch-lane-box" />
          <text x="37" y="15" textAnchor="middle" className="sap-arch-lane-code">SECURITY</text>
        </g>
        <g transform="translate(20, 48)" className="sap-orbit-pill">
          <rect width="70" height="22" rx="6" className="sap-arch-lane-box" />
          <text x="35" y="15" textAnchor="middle" className="sap-arch-lane-code">BACKUP</text>
        </g>
      </g>

      {/* Right Live Telemetry Bars & Heartbeat Curve */}
      <g transform="translate(300, 32)">
        <rect width="312" height="186" rx="12" className="sap-arch-lane-box" />
        <text x="16" y="26" className="sap-arch-lane-title">System Health &amp; Administration</text>
        <text x="16" y="42" className="sap-arch-lane-sub">Performance, TMS Queue, User Auth &amp; Backups</text>

        {/* Animated signal bars */}
        {[
          { label: 'Performance', w: 224, val: 'Nominal', y: 66, d: '0s' },
          { label: 'TMS & Refresh', w: 196, val: 'Synced', y: 98, d: '0.35s' },
          { label: 'Security & Auth', w: 238, val: 'Active', y: 130, d: '0.7s' },
        ].map((bar) => (
          <g key={bar.label} transform={`translate(16, ${bar.y})`}>
            <text y="0" className="sap-arch-lane-sub">{bar.label}</text>
            <text x="280" y="0" textAnchor="end" className="sap-arch-lane-code">{bar.val}</text>
            <rect y="7" width="280" height="6" rx="3" fill="#0d2029" />
            <rect
              y="7"
              width={bar.w}
              height="6"
              rx="3"
              className="sap-telemetry-bar"
              style={{ '--bar-delay': bar.d }}
            />
          </g>
        ))}

        {/* Live heartbeat line */}
        <path
          d="M 16 168 L 76 168 L 90 154 L 104 176 L 118 160 L 132 168 L 210 168 L 222 156 L 234 173 L 246 168 L 296 168"
          fill="none"
          stroke="#bfe5d3"
          strokeWidth="1.8"
          className="sap-heartbeat-line"
        />
      </g>
    </svg>
  );
}

function MigrationDiagram({ current }) {
  return (
    <svg
      className="sap-arch-svg"
      viewBox="0 0 640 250"
      role="img"
      aria-label={`${current.title} dual-stack OS/DB migration bridge`}
    >
      <defs>
        <linearGradient id="sap-mig-grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#7fa299" stopOpacity="0.3" />
          <stop offset="50%" stopColor="#bfe5d3" stopOpacity="1" />
          <stop offset="100%" stopColor="#bfe5d3" stopOpacity="0.6" />
        </linearGradient>
      </defs>

      {/* Left: Source Landscape Stack */}
      <g transform="translate(24, 30)">
        <g className="sap-stack-inner">
          <rect width="174" height="190" rx="12" className="sap-arch-lane-box" />
          <rect x="14" y="14" width="96" height="20" rx="5" fill="rgba(127, 162, 153, 0.16)" />
          <text x="62" y="27.5" textAnchor="middle" className="sap-arch-lane-code" style={{ fill: '#cfe0d8' }}>SOURCE STACK</text>
          <text x="14" y="52" className="sap-arch-lane-sub">Current OS &amp; Database</text>

          {[
            { name: 'SAP Core', tag: 'ABAP / Java' },
            { name: 'Database', tag: 'Legacy DB' },
            { name: 'OS Layer', tag: 'Source OS' },
          ].map((layer, idx) => (
            <g key={layer.name} transform={`translate(14, ${66 + idx * 38})`}>
              <rect width="146" height="30" rx="6" fill="#0d2029" stroke="#355460" />
              <text x="10" y="19" className="sap-arch-lane-sub" style={{ fill: '#d6e5dd', fontWeight: 600 }}>{layer.name}</text>
              <text x="136" y="19" textAnchor="end" className="sap-arch-lane-sub" style={{ fontSize: '9.5px' }}>{layer.tag}</text>
            </g>
          ))}
        </g>
      </g>

      {/* Center: Migration Cutover Streams */}
      {[
        { y: 78, label: 'SYSTEM COPY', delay: '0s', idx: '1' },
        { y: 125, label: 'OS / DB MIGRATE', delay: '-0.9s', idx: '2' },
        { y: 172, label: 'PATCH & VERIFY', delay: '-1.8s', idx: '3' },
      ].map((stream) => (
        <g key={stream.label}>
          <path
            d={`M 198 ${stream.y} C 254 ${stream.y - 16}, 386 ${stream.y + 16}, 442 ${stream.y}`}
            className="sap-arch-track"
            fill="none"
          />
          <path
            d={`M 198 ${stream.y} C 254 ${stream.y - 16}, 386 ${stream.y + 16}, 442 ${stream.y}`}
            className={`sap-arch-pulse-line sap-arch-pulse-line--${stream.idx}`}
            fill="none"
            stroke="url(#sap-mig-grad)"
          />
          <circle r="3.5" className="sap-transport-orb">
            <animateMotion
              dur="2.8s"
              begin={stream.delay}
              repeatCount="indefinite"
              path={`M 198 ${stream.y} C 254 ${stream.y - 16}, 386 ${stream.y + 16}, 442 ${stream.y}`}
            />
          </circle>
          <g transform={`translate(256, ${stream.y - 13})`}>
            <rect width="128" height="26" rx="13" fill="#132e3b" stroke="#bfe5d3" strokeWidth="1.2" />
            <text x="64" y="16.5" textAnchor="middle" className="sap-arch-lane-code">{stream.label}</text>
          </g>
        </g>
      ))}

      {/* Right: Target Modernized Landscape Stack */}
      <g transform="translate(442, 30)">
        <g className="sap-stack-inner">
          <rect width="174" height="190" rx="12" className="sap-tier-box is-prd" />
          <rect x="14" y="14" width="110" height="20" rx="5" className="sap-arch-lane-pill" />
          <text x="69" y="27.5" textAnchor="middle" className="sap-arch-lane-code">MODERN TARGET</text>
          <text x="14" y="52" className="sap-arch-lane-sub" style={{ fill: '#d6e5dd' }}>Stabilized Landscape</text>

          {[
            { name: 'Modern SAP Core', status: 'Ready' },
            { name: 'Target DB & Patch', status: 'Synced' },
            { name: 'Post-Migration QA', status: 'Verified' },
          ].map((layer, idx) => (
            <g key={layer.name} transform={`translate(14, ${66 + idx * 38})`}>
              <rect width="146" height="30" rx="6" fill="rgba(191, 229, 211, 0.1)" stroke="rgba(191, 229, 211, 0.48)" />
              <text x="10" y="19" className="sap-arch-lane-title" style={{ fontSize: '10.5px' }}>{layer.name}</text>
              <text x="136" y="19" textAnchor="end" className="sap-arch-lane-code" style={{ fontSize: '9px' }}>{layer.status}</text>
            </g>
          ))}
        </g>
      </g>
    </svg>
  );
}

function ProductionSupportDiagram({ current }) {
  return (
    <svg
      className="sap-arch-svg"
      viewBox="0 0 640 250"
      role="img"
      aria-label={`${current.title} L1 to L3 SLA escalation and RCA matrix`}
    >
      <defs>
        <linearGradient id="sap-sla-beam" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#7fa299" stopOpacity="0.3" />
          <stop offset="50%" stopColor="#bfe5d3" stopOpacity="1" />
          <stop offset="100%" stopColor="#bfe5d3" stopOpacity="0.4" />
        </linearGradient>
      </defs>

      {/* Left Intake Node */}
      <g transform="translate(26, 78)">
        <rect width="124" height="94" rx="12" className="sap-arch-lane-box" />
        <circle cx="62" cy="30" r="14" fill="rgba(191, 229, 211, 0.16)" stroke="#bfe5d3" />
        <text x="62" y="34" textAnchor="middle" className="sap-arch-lane-code">SLA</text>
        <text x="62" y="60" textAnchor="middle" className="sap-arch-lane-title" style={{ fontSize: '12px' }}>Incidents &amp;</text>
        <text x="62" y="76" textAnchor="middle" className="sap-arch-lane-sub">Change Intake</text>
      </g>

      {/* Fan-out to L1, L2, L3 and converge to Resolved/RCA */}
      {[
        { tier: 'L1', title: 'First-Line Triage', sub: 'Service requests & health', y: 48, d: '1' },
        { tier: 'L2', title: 'Technical Analysis', sub: 'Performance & incidents', y: 125, d: '2' },
        { tier: 'L3', title: 'Deep RCA & Release', sub: 'Change & root-cause fix', y: 202, d: '3' },
      ].map((row) => (
        <g key={row.tier}>
          <path d={`M 150 125 C 185 125, 195 ${row.y}, 228 ${row.y}`} className="sap-arch-track" fill="none" />
          <path
            d={`M 150 125 C 185 125, 195 ${row.y}, 228 ${row.y}`}
            className={`sap-arch-pulse-line sap-arch-pulse-line--${row.d}`}
            fill="none"
            stroke="url(#sap-sla-beam)"
          />
          <path d={`M 432 ${row.y} C 464 ${row.y}, 472 125, 502 125`} className="sap-arch-track" fill="none" />
          <path
            d={`M 432 ${row.y} C 464 ${row.y}, 472 125, 502 125`}
            className={`sap-arch-pulse-line sap-arch-pulse-line--${row.d}`}
            fill="none"
            stroke="url(#sap-sla-beam)"
          />

          <g transform={`translate(228, ${row.y - 24})`}>
            <g className={`sap-arch-lane sap-arch-lane--${row.d}`}>
              <rect width="204" height="48" rx="9" className="sap-arch-lane-box" />
              <rect x="10" y="12" width="34" height="24" rx="5" className="sap-arch-lane-pill" />
              <text x="27" y="28" textAnchor="middle" className="sap-arch-lane-code">{row.tier}</text>
              <text x="54" y="21" className="sap-arch-lane-title" style={{ fontSize: '12px' }}>{row.title}</text>
              <text x="54" y="36" className="sap-arch-lane-sub">{row.sub}</text>
            </g>
          </g>
        </g>
      ))}

      {/* Right Stabilized Output */}
      <g transform="translate(502, 74)">
        <rect width="114" height="102" rx="12" className="sap-tier-box is-prd" />
        <circle cx="57" cy="34" r="15" fill="#bfe5d3" />
        <path d="M 50 34 L 55 39 L 64 29" fill="none" stroke="#10252f" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <text x="57" y="66" textAnchor="middle" className="sap-arch-lane-title" style={{ fontSize: '12px' }}>Resolved</text>
        <text x="57" y="82" textAnchor="middle" className="sap-arch-lane-sub">RCA &amp; SLA Met</text>
      </g>
    </svg>
  );
}

const capabilityVisuals = {
  implementation: ImplementationDiagram,
  'application-support': ApplicationSupportDiagram,
  migration: MigrationDiagram,
  'production-support': ProductionSupportDiagram,
};

export function SapCapabilityArchitecture({ capability, capabilities, onSelect }) {
  const [motionPaused, setMotionPaused] = useState(false);
  const current = capability || capabilities[0];
  const VisualDiagram = capabilityVisuals[current.id] || ImplementationDiagram;

  return (
    <div
      className={`sap-arch-stage ${motionPaused ? 'is-paused' : ''}`}
      aria-label="Interactive SAP consulting architecture visualization"
    >
      <div className="sap-arch-topbar">
        <div className="sap-arch-title-row">
          <span className="sap-console-dot" aria-hidden="true" />
          <span className="sap-arch-caption">Track {current.code} · {current.stageLabel}</span>
        </div>
        <div className="sap-arch-controls">
          <span className="sap-pipeline-badge">{current.badge}</span>
          <button
            type="button"
            className="sap-arch-pause"
            aria-pressed={motionPaused}
            aria-label={motionPaused ? 'Resume workflow diagram animation' : 'Pause workflow diagram animation'}
            onClick={() => setMotionPaused((prev) => !prev)}
            title={motionPaused ? 'Resume animation' : 'Pause animation'}
          >
            <i className={`fas ${motionPaused ? 'fa-play' : 'fa-pause'}`} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Domain-Specific Motion Graphics Diagram */}
      <div className="sap-arch-diagram-box" key={current.id}>
        <VisualDiagram current={current} />
      </div>

      {/* Synchronized Deliverables Panel */}
      <div className="sap-arch-deliverables" key={`${current.id}-points`}>
        <div className="sap-arch-deliv-head">
          <h4>{current.title}</h4>
          <p>{current.summary}</p>
        </div>
        <ul className="sap-arch-deliv-list">
          {current.points.map((point, idx) => (
            <li key={point} style={{ '--stagger-i': idx }}>
              <span className="sap-arch-deliv-num">{String(idx + 1).padStart(2, '0')}</span>
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Quick Track Switcher Dots */}
      <div className="sap-arch-footer">
        <div className="sap-arch-stepper" role="tablist" aria-label="Switch SAP consulting track">
          {capabilities.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={item.id === current.id}
              className={`sap-arch-dot-btn ${item.id === current.id ? 'is-active' : ''}`}
              onClick={() => onSelect(item.id)}
            >
              <span>{item.code}</span>
            </button>
          ))}
        </div>
        <Link className="sap-arch-cta-link" to={`/contact?subject=${encodeURIComponent(current.title)}`}>
          Discuss {current.stageLabel} <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </div>
  );
}

function GlobalSphereCanvas({ paused }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const size = 210;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    canvas.style.width = `${size}px`;
    canvas.style.height = `${size}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Fibonacci sphere distribution for crisp dot-matrix globe
    const pointCount = 160;
    const points = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < pointCount; i += 1) {
      const y = 1 - (i / (pointCount - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      points.push({
        x: Math.cos(theta) * r,
        y,
        z: Math.sin(theta) * r,
        beacon: i === 24 || i === 72 || i === 118,
      });
    }

    const radius = 78;
    const cx = size / 2;
    const cy = size / 2;
    const tilt = 0.28;
    const cosT = Math.cos(tilt);
    const sinT = Math.sin(tilt);
    let angle = 0.6;
    let rafId = 0;

    const render = () => {
      ctx.clearRect(0, 0, size, size);

      // Subtle outer atmospheric rim
      const rim = ctx.createRadialGradient(cx, cy, radius * 0.55, cx, cy, radius * 1.18);
      rim.addColorStop(0, 'rgba(66, 114, 99, 0.14)');
      rim.addColorStop(0.75, 'rgba(191, 229, 211, 0.08)');
      rim.addColorStop(1, 'rgba(16, 37, 47, 0)');
      ctx.fillStyle = rim;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.18, 0, Math.PI * 2);
      ctx.fill();

      // Sphere outline
      ctx.strokeStyle = 'rgba(127, 162, 153, 0.28)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.stroke();

      // Equatorial & meridian rings
      ctx.strokeStyle = 'rgba(191, 229, 211, 0.22)';
      ctx.beginPath();
      ctx.ellipse(cx, cy, radius, radius * 0.3, -0.15, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(127, 162, 153, 0.22)';
      ctx.beginPath();
      ctx.ellipse(cx, cy, radius * 0.34, radius, 0.12, 0, Math.PI * 2);
      ctx.stroke();

      const cosA = Math.cos(angle);
      const sinA = Math.sin(angle);

      // Project 3D sphere points
      const projected = points.map((p) => {
        const x1 = p.x * cosA - p.z * sinA;
        const z1 = p.x * sinA + p.z * cosA;
        const y2 = p.y * cosT - z1 * sinT;
        const z2 = p.y * sinT + z1 * cosT;
        return {
          sx: cx + x1 * radius,
          sy: cy + y2 * radius,
          z: z2,
          beacon: p.beacon,
        };
      }).sort((a, b) => a.z - b.z);

      const beacons = [];
      for (const pt of projected) {
        const depth = (pt.z + 1) * 0.5;
        if (pt.beacon && pt.z > -0.15) {
          beacons.push(pt);
        }
        ctx.fillStyle = pt.beacon && pt.z > -0.1
          ? `rgba(191, 229, 211, ${0.4 + depth * 0.6})`
          : `rgba(196, 219, 211, ${0.1 + depth * 0.55})`;
        ctx.beginPath();
        ctx.arc(pt.sx, pt.sy, pt.beacon && pt.z > -0.1 ? 3 : 0.9 + depth * 1.1, 0, Math.PI * 2);
        ctx.fill();
      }

      // Connect visible beacons with subtle arc
      if (beacons.length >= 2) {
        ctx.strokeStyle = 'rgba(191, 229, 211, 0.45)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(beacons[0].sx, beacons[0].sy);
        for (let i = 1; i < beacons.length; i += 1) {
          const midX = (beacons[i - 1].sx + beacons[i].sx) / 2;
          const midY = (beacons[i - 1].sy + beacons[i].sy) / 2 - 14;
          ctx.quadraticCurveTo(midX, midY, beacons[i].sx, beacons[i].sy);
        }
        ctx.stroke();
      }

      if (!reducedMotion && !paused) {
        angle += 0.008;
        rafId = window.requestAnimationFrame(render);
      }
    };

    render();
    return () => window.cancelAnimationFrame(rafId);
  }, [paused]);

  return <canvas ref={canvasRef} className="sap-globe-canvas" aria-hidden="true" />;
}

export function SapGlobalNetwork({
  regions,
  stages,
  activeStageIndex,
  onStageChange,
}) {
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || paused || !stages?.length) return undefined;
    const timer = window.setInterval(() => {
      onStageChange((prev) => (prev + 1) % stages.length);
    }, 3400);
    return () => window.clearInterval(timer);
  }, [paused, stages?.length, onStageChange]);

  const currentStage = stages[activeStageIndex] || stages[0];
  const progressPct = ((activeStageIndex + 1) / stages.length) * 100;

  return (
    <div
      className={`sap-network-card ${paused ? 'is-paused' : ''}`}
      aria-label="Global SAP delivery presence and 6-stage engagement model"
    >
      <div className="sap-network-head">
        <div className="sap-arch-title-row">
          <span className="sap-console-dot" aria-hidden="true" />
          <span>Global Delivery &amp; Engagement</span>
        </div>
        <div className="sap-arch-controls">
          <span className="sap-network-stage">Stage {currentStage.step} / 06</span>
          <button
            type="button"
            className="sap-arch-pause"
            aria-pressed={paused}
            aria-label={paused ? 'Resume global animation' : 'Pause global animation'}
            onClick={() => setPaused((prev) => !prev)}
          >
            <i className={`fas ${paused ? 'fa-play' : 'fa-pause'}`} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Simple, Non-Clickable Locations Strip (No Hover Effects) */}
      <ul className="sap-static-locations" aria-label="SAP consulting regions">
        {regions.map((region) => (
          <li key={region.id} className="sap-static-loc-item">
            <span className="sap-loc-icon" aria-hidden="true">
              {region.id === 'intl' ? (
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <circle cx="12" cy="12" r="9" />
                  <ellipse cx="12" cy="12" rx="4" ry="9" />
                  <path d="M3.6 9h16.8M3.6 15h16.8" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11Z" />
                  <circle cx="12" cy="10" r="2.3" />
                </svg>
              )}
            </span>
            <div className="sap-loc-text">
              <strong>{region.name}</strong>
              <span>{region.role}</span>
            </div>
          </li>
        ))}
      </ul>

      {/* Premium 3D Globe + 6-Stage Engagement Choreography */}
      <div className="sap-global-engine">
        <div className="sap-globe-panel">
          <GlobalSphereCanvas paused={paused} />
          <p className="sap-globe-caption">India • United States • Global</p>
        </div>

        <div className="sap-stage-feed">
          <div className="sap-engagement-deck-head">
            <span>Our 6-Stage Engagement Model</span>
            <div className="sap-engagement-rail" aria-hidden="true">
              <span style={{ width: `${progressPct}%` }} />
            </div>
          </div>

          <ol className="sap-stage-sequence">
            {stages.map((item, idx) => {
              const isActive = activeStageIndex === idx;
              return (
                <li key={item.step} className={`sap-seq-item ${isActive ? 'is-active' : ''}`}>
                  <button
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => onStageChange(idx)}
                  >
                    <span className="sap-seq-num">{item.step}</span>
                    <span className="sap-seq-title">{item.title}</span>
                  </button>
                </li>
              );
            })}
          </ol>

          <div className="sap-engagement-active" key={currentStage.step}>
            <span className="sap-engagement-badge">{currentStage.step}</span>
            <div>
              <strong>{currentStage.title}</strong>
              <p>{currentStage.detail}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const domainFilters = [
  { id: 'all', label: 'All Operations (12)' },
  { id: 'landscape', label: 'Landscape & TMS' },
  { id: 'monitoring', label: 'Monitoring & Logs' },
  { id: 'upgrades', label: 'Upgrades & Support' },
];

export function SapOperationsConsole({ activeDomain, onDomainChange, visibleCount }) {
  return (
    <div className="sap-console-card" aria-label="SAP BASIS technical operations console preview">
      <div className="sap-console-bar">
        <div className="sap-console-title-group">
          <span className="sap-console-dot" aria-hidden="true" />
          <span>SAP BASIS Operations Monitor</span>
        </div>
        <span className="sap-console-status">{visibleCount} Active Exercises</span>
      </div>

      <div className="sap-console-tabs" role="tablist" aria-label="Filter SAP practical learning exercises">
        {domainFilters.map((filter) => (
          <button
            key={filter.id}
            type="button"
            role="tab"
            aria-selected={activeDomain === filter.id}
            className={`sap-console-tab ${activeDomain === filter.id ? 'is-active' : ''}`}
            onClick={() => onDomainChange(filter.id)}
          >
            {filter.label}
          </button>
        ))}
      </div>

      <div className="sap-console-metrics">
        <div>
          <span className="sap-metric-key">TMS Queue</span>
          <strong className="sap-metric-val">STMS • Synced</strong>
        </div>
        <div>
          <span className="sap-metric-key">Batch &amp; DB</span>
          <strong className="sap-metric-val">SM37 / DB02</strong>
        </div>
        <div>
          <span className="sap-metric-key">Syslog &amp; RCA</span>
          <strong className="sap-metric-val">SM21 / L1–L3</strong>
        </div>
      </div>

      <svg className="sap-console-wave" viewBox="0 0 480 64" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="sap-wave-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#bfe5d3" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#bfe5d3" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M0 44 C 48 40, 84 18, 132 28 C 180 38, 220 14, 276 22 C 330 30, 384 10, 480 18 L 480 64 L 0 64 Z"
          fill="url(#sap-wave-fill)"
        />
        <path
          className="sap-wave-stroke"
          d="M0 44 C 48 40, 84 18, 132 28 C 180 38, 220 14, 276 22 C 330 30, 384 10, 480 18"
          fill="none"
          stroke="#bfe5d3"
          strokeWidth="2"
        />
      </svg>
    </div>
  );
}
