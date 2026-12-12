"use client";

/**
 * NatureJourney — scroll-driven road trip through a cartoon countryside.
 *
 * - Vertical scroll drives a rider along a winding road (the section is sticky).
 * - Parallax layers: sky → clouds → far hills → mid hills → road world → foreground grass.
 * - Sky shifts from morning to golden hour as the journey goes on; sun travels an arc.
 * - Each stop (school / college / company) has a building, a road marker and an info card
 *   that lights up and raises its flag when the bike arrives.
 *
 * - Optional engine sound (Web Audio, synthesised — no audio files). Off by default; browsers only
 *   allow audio after a click, so it starts from the built-in toggle or via `sound`.
 */

import { useEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties, ReactElement } from "react";

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

export type StopKind = "school" | "highschool" | "college" | "company";

export type JourneyStop = {
  kind: StopKind;
  label: string;
  title: string;
  period: string;
  points: string[];
  note?: string;
};

export const DEFAULT_STOPS: JourneyStop[] = [
  {
    kind: "school",
    label: "Foundation",
    title: "Guidance Academy",
    period: "2018 – 2020",
    points: ["Matriculation", "Percentage: 74%", "MSD, WB, India"],
    note: "The journey kicks off with academic discipline and foundational science.",
  },
  {
    kind: "highschool",
    label: "Intermediate",
    title: "Guidance Academy",
    period: "2020 – 2022",
    points: ["Intermediate", "Percentage: 92.8%", "MSD, WB, India"],
    note: "Major acceleration: graduating top of class with 92.8% and embracing computing.",
  },
  {
    kind: "college",
    label: "Engineering",
    title: "MAKAUT (WBUT)",
    period: "2022 – 2026",
    points: ["Bachelor of Technology - IT", "CGPA: 8.2", "Nadia, WB, India"],
    note: "Full-stack architecture, algorithms, modern frontends & scalable systems.",
  },
  {
    kind: "company",
    label: "Current Expedition",
    title: "Napplied",
    period: "July 2026 – Present",
    points: ["AI Frontend Engineer", "Bangalore, Karnataka, India"],
    note: "Architecting autonomous AI interfaces, frontend architectures & digital products.",
  },
];

type Props = {
  stops?: JourneyStop[];
  id?: string;
  eyebrow?: string;
  heading?: string;
  startLabel?: string;
  /** total scroll distance of the section, e.g. "500vh" (default: ~95vh per stop + 120vh) */
  scrollLength?: string;
  /** control the engine sound from outside. Omit to use the built-in toggle. */
  sound?: boolean;
  onSoundChange?: (on: boolean) => void;
  /** show the built-in sound toggle (default true) */
  showSoundToggle?: boolean;
};

/* ------------------------------------------------------------------ */
/* Geometry (world units: height is always 1000, width depends on stops) */
/* ------------------------------------------------------------------ */

const H = 1000;
const STOP_GAP = 1350;
const FIRST_STOP = 1250;
const ROAD_START = 380;
const FAR = 0.3;
const MID = 0.55;
const CLOUDS = 0.12;
const FORE = 1.2;

const r1 = (n: number) => Math.round(n * 10) / 10;
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

const roadY = (x: number) => 770 + 34 * Math.sin(x / 430) + 18 * Math.sin(x / 170 + 1.3);
const roadSlope = (x: number) => (34 / 430) * Math.cos(x / 430) + (18 / 170) * Math.cos(x / 170 + 1.3);
const groundTop = (x: number) => roadY(x) - 105 + 18 * Math.sin(x / 300 + 2);
const midHill = (x: number) => 618 + 36 * Math.sin(x / 420 + 1.7) + 16 * Math.sin(x / 170);
const farHill = (x: number) => 560 + 42 * Math.sin(x / 600 + 0.5) + 22 * Math.sin(x / 230 + 2);

function curvePath(fn: (x: number) => number, x0: number, x1: number, step = 16) {
  let d = `M${r1(x0)} ${r1(fn(x0))}`;
  for (let x = x0 + step; x <= x1; x += step) d += `L${r1(x)} ${r1(fn(x))}`;
  return d;
}
const areaPath = (fn: (x: number) => number, x0: number, x1: number) =>
  `${curvePath(fn, x0, x1)}L${r1(x1)} ${H}L${r1(x0)} ${H}Z`;

function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildGeometry(n: number) {
  const stopXs = Array.from({ length: n }, (_, i) => FIRST_STOP + i * STOP_GAP);
  const roadEnd = (stopXs[n - 1] ?? FIRST_STOP) + 650;
  const worldW = roadEnd + 700;
  return { stopXs, roadEnd, worldW };
}
type Geo = ReturnType<typeof buildGeometry>;

/* ------------------------------------------------------------------ */
/* Colours                                                             */
/* ------------------------------------------------------------------ */

const C = {
  far: "#bfe2a6",
  mid: "#98d06e",
  midTree: "#6eb24a",
  midTree2: "#5aa03d",
  meadowTop: "#a9da72",
  meadowBot: "#80c24f",
  front: "#6ab343",
  frontBot: "#4f9933",
  shoulder: "#ead9a6",
  asphalt: "#585d64",
  dash: "#f8f4e6",
  trunk: "#7b4b2a",
  leafDark: "#4f9b36",
  leaf: "#6cbf45",
  leafLight: "#9ad86a",
  red: "#C8102E",
  ink: "#111111",
};

// sky keyframes: morning → noon → golden hour
const SKY: [number, string, string][] = [
  [0, "#86cdf0", "#fde4c8"],
  [0.5, "#5db7ec", "#d4f0fd"],
  [1, "#7ea6d6", "#ffc88a"],
];
function hexMix(a: string, b: string, t: number) {
  const pa = parseInt(a.slice(1), 16);
  const pb = parseInt(b.slice(1), 16);
  const ch = (s: number) =>
    Math.round(lerp((pa >> s) & 255, (pb >> s) & 255, t))
      .toString(16)
      .padStart(2, "0");
  return `#${ch(16)}${ch(8)}${ch(0)}`;
}
function skyAt(p: number) {
  const i = p < SKY[1][0] ? 0 : 1;
  const [p0, t0, b0] = SKY[i];
  const [p1, t1, b1] = SKY[i + 1];
  const t = clamp((p - p0) / (p1 - p0), 0, 1);
  return [hexMix(t0, t1, t), hexMix(b0, b1, t)];
}

/* ------------------------------------------------------------------ */
/* Scenery pieces                                                      */
/* ------------------------------------------------------------------ */

function Cloud({ x, y, s, o = 1 }: { x: number; y: number; s: number; o?: number }) {
  return (
    <g transform={`translate(${r1(x)} ${r1(y)}) scale(${r1(s * 100) / 100})`} opacity={o} fill="#fff">
      <circle cx="0" cy="0" r="40" />
      <circle cx="46" cy="-20" r="52" />
      <circle cx="102" cy="-6" r="42" />
      <circle cx="142" cy="10" r="30" />
      <rect x="-24" y="0" width="190" height="40" rx="20" />
    </g>
  );
}

function RoundTree({ x, y, s, k }: { x: number; y: number; s: number; k: number }) {
  return (
    <g transform={`translate(${r1(x)} ${r1(y)}) scale(${r1(s * 100) / 100})`}>
      <ellipse cx="0" cy="2" rx="42" ry="7" fill="rgba(40,80,20,.18)" />
      <g className="jr-tree" style={{ animationDelay: `${-(k % 7) * 0.6}s` }}>
        <path d="M-7 0 L-4 -78 L4 -78 L7 0Z" fill={C.trunk} />
        <path d="M0 -50 L-20 -78 M1 -60 L18 -88" stroke={C.trunk} strokeWidth="5" strokeLinecap="round" />
        <circle cx="-28" cy="-96" r="30" fill={C.leafDark} />
        <circle cx="27" cy="-100" r="32" fill={C.leafDark} />
        <circle cx="0" cy="-128" r="40" fill={C.leaf} />
        <circle cx="-30" cy="-120" r="24" fill={C.leaf} />
        <circle cx="30" cy="-124" r="24" fill={C.leaf} />
        <circle cx="-12" cy="-146" r="18" fill={C.leafLight} opacity=".75" />
        <circle cx="16" cy="-112" r="10" fill={C.leafLight} opacity=".5" />
      </g>
    </g>
  );
}

function Cypress({ x, y, s, k, color = C.leaf }: { x: number; y: number; s: number; k: number; color?: string }) {
  return (
    <g transform={`translate(${r1(x)} ${r1(y)}) scale(${r1(s * 100) / 100})`}>
      <g className="jr-tree" style={{ animationDelay: `${-(k % 5) * 0.7}s` }}>
        <rect x="-3" y="-16" width="6" height="16" fill={C.trunk} />
        <path d="M0 -150 C 20 -110 22 -42 0 -12 C -22 -42 -20 -110 0 -150Z" fill={color} />
        <path d="M0 -150 C -20 -110 -22 -42 0 -12 C -6 -50 -6 -110 0 -150Z" fill="#fff" opacity=".18" />
      </g>
    </g>
  );
}

function Flower({ x, y, kind, s = 1 }: { x: number; y: number; kind: number; s?: number }) {
  const t = `translate(${r1(x)} ${r1(y)}) scale(${r1(s * 100) / 100})`;
  if (kind === 0)
    return (
      <g transform={t}>
        <path d="M0 0 V14" stroke="#4d8f2f" strokeWidth="2" />
        <circle r="7.5" fill="#fff" />
        <circle r="3" fill="#f6c21c" />
      </g>
    );
  if (kind === 1)
    return (
      <g transform={t}>
        <path d="M0 0 V12" stroke="#4d8f2f" strokeWidth="2" />
        <circle r="5.5" fill="#ff8a3d" />
        <circle r="2" fill="#b4441a" />
      </g>
    );
  if (kind === 2)
    return (
      <g transform={t}>
        <path d="M0 0 V12" stroke="#4d8f2f" strokeWidth="2" />
        <circle r="5" fill="#5b8def" />
        <circle r="1.8" fill="#fff4b0" />
      </g>
    );
  return (
    <g transform={t}>
      <path d="M0 0 V12" stroke="#4d8f2f" strokeWidth="2" />
      <circle r="5" fill="#f7a8c4" />
      <circle r="1.8" fill="#fff" />
    </g>
  );
}

function Tuft({ x, y, s, color, k }: { x: number; y: number; s: number; color: string; k: number }) {
  return (
    <g transform={`translate(${r1(x)} ${r1(y)}) scale(${r1(s * 100) / 100})`}>
      <path
        className="jr-sway"
        style={{ animationDelay: `${-(k % 9) * 0.35}s` }}
        d="M-14 0 Q-16 -26 -24 -40 Q-8 -24 -5 0Z M-6 0 Q-4 -36 2 -54 Q6 -30 5 0Z M3 0 Q12 -24 26 -36 Q14 -18 13 0Z"
        fill={color}
      />
    </g>
  );
}

/* Buildings — origin is the centre of the base */
function Building({ kind }: { kind: StopKind }): ReactElement {
  const win = "#a7dcf7";
  if (kind === "school")
    return (
      <g>
        <ellipse cx="0" cy="4" rx="110" ry="10" fill="rgba(40,80,20,.2)" />
        <rect x="-80" y="-110" width="160" height="110" fill="#fff7ec" />
        <path d="M-96 -108 L0 -168 L96 -108Z" fill={C.red} />
        <circle cx="0" cy="-130" r="12" fill="#fff7ec" />
        <path d="M0 -138 V-130 H6" stroke={C.ink} strokeWidth="2" fill="none" />
        <rect x="-15" y="-48" width="30" height="48" rx="3" fill="#8b5e3c" />
        <rect x="-62" y="-86" width="30" height="26" rx="2" fill={win} />
        <rect x="32" y="-86" width="30" height="26" rx="2" fill={win} />
        <rect x="-62" y="-44" width="30" height="24" rx="2" fill={win} />
        <rect x="32" y="-44" width="30" height="24" rx="2" fill={win} />
        <rect x="-80" y="-112" width="160" height="6" fill="#f1dfc6" />
      </g>
    );
  if (kind === "highschool")
    return (
      <g>
        <ellipse cx="0" cy="4" rx="130" ry="10" fill="rgba(40,80,20,.2)" />
        <rect x="-100" y="-150" width="200" height="150" fill="#fff3e3" />
        <rect x="-28" y="-206" width="56" height="60" fill="#fff3e3" />
        <path d="M-36 -204 L0 -240 L36 -204Z" fill={C.red} />
        <circle cx="0" cy="-178" r="15" fill="#fff" stroke={C.ink} strokeWidth="2.5" />
        <path d="M0 -188 V-178 L7 -174" stroke={C.ink} strokeWidth="2" fill="none" />
        <rect x="-108" y="-156" width="216" height="10" rx="2" fill={C.red} />
        {[-78, -44, 24, 58].map((wx) =>
          [-126, -84].map((wy) => <rect key={`${wx}${wy}`} x={wx} y={wy} width="22" height="28" rx="2" fill={win} />),
        )}
        <rect x="-18" y="-54" width="36" height="54" rx="3" fill="#8b5e3c" />
        <rect x="-78" y="-46" width="40" height="24" rx="2" fill={win} />
        <rect x="38" y="-46" width="40" height="24" rx="2" fill={win} />
      </g>
    );
  if (kind === "college")
    return (
      <g>
        <ellipse cx="0" cy="4" rx="160" ry="11" fill="rgba(40,80,20,.2)" />
        <rect x="-140" y="-16" width="280" height="16" fill="#e9e1d3" />
        <rect x="-130" y="-30" width="260" height="14" fill="#f2ebdf" />
        <rect x="-120" y="-150" width="240" height="120" fill="#faf6ee" />
        <path d="M-60 -196 A60 60 0 0 1 60 -196Z" fill="#7aa9c7" />
        <rect x="-64" y="-200" width="128" height="10" fill="#e9e1d3" />
        <path d="M-138 -150 L0 -200 L138 -150Z" fill="#f2ebdf" />
        <path d="M-138 -150 L0 -200 L138 -150" stroke="#d9cfbe" strokeWidth="4" fill="none" />
        <circle cx="0" cy="-168" r="10" fill={C.red} />
        {[-100, -60, -20, 20, 60, 100].map((cx) => (
          <g key={cx}>
            <rect x={cx - 8} y="-142" width="16" height="108" fill="#fff" />
            <rect x={cx - 11} y="-146" width="22" height="6" fill="#e4dacb" />
          </g>
        ))}
        <rect x="-16" y="-80" width="32" height="50" rx="16" fill="#8b5e3c" opacity=".85" />
        <path d="M0 -256 V-226" stroke="#9ca3af" strokeWidth="3" />
      </g>
    );
  return (
    <g>
      <ellipse cx="0" cy="4" rx="140" ry="10" fill="rgba(40,80,20,.2)" />
      <rect x="10" y="-140" width="110" height="140" rx="4" fill="#dbe7f0" />
      {[0, 1, 2, 3].map((r) =>
        [0, 1, 2].map((c) => (
          <rect key={`${r}${c}`} x={22 + c * 32} y={-126 + r * 30} width="22" height="18" rx="2" fill="#9ccbe8" />
        )),
      )}
      <rect x="-80" y="-250" width="110" height="250" rx="6" fill="#2f3b4c" />
      {Array.from({ length: 8 }).map((_, r) =>
        [0, 1, 2].map((c) => (
          <rect
            key={`t${r}${c}`}
            x={-70 + c * 34}
            y={-238 + r * 28}
            width="24"
            height="18"
            rx="2"
            fill={(r + c) % 3 === 0 ? "#ffe39a" : "#7fb8dc"}
            opacity=".95"
          />
        )),
      )}
      <rect x="-80" y="-262" width="110" height="14" rx="4" fill={C.red} />
      <rect x="-40" y="-36" width="32" height="36" rx="2" fill="#a9d3ec" />
    </g>
  );
}

const BUILD_H: Record<StopKind, number> = { school: 168, highschool: 240, college: 256, company: 262 };
const BUILD_W: Record<StopKind, number> = { school: 96, highschool: 108, college: 140, company: 120 };

/* ------------------------------------------------------------------ */
/* Static layer content (computed once per geometry)                   */
/* ------------------------------------------------------------------ */

function buildScene(geo: Geo, stops: JourneyStop[], startLabel: string) {
  const { worldW, stopXs, roadEnd } = geo;
  const rnd = mulberry32(42);
  const R = (a: number, b: number) => a + rnd() * (b - a);
  const nearStop = (x: number, pad: number) => stopXs.some((sx) => Math.abs(sx - x) < pad);

  /* sky clouds (factor CLOUDS) */
  const skyClouds: ReactElement[] = [];
  for (let x = 80, i = 0; x < worldW * CLOUDS + 3000; x += R(380, 620), i++)
    skyClouds.push(
      <g
        key={i}
        className="jr-drift"
        style={{ animationDuration: `${r1(R(26, 44))}s`, animationDelay: `${-r1(R(0, 30))}s` }}
      >
        <Cloud x={x} y={R(110, 300)} s={R(0.35, 0.75)} o={R(0.75, 0.95)} />
      </g>,
    );

  /* far: big horizon clouds + hills */
  const farW = worldW * FAR + 2600;
  const horizon: ReactElement[] = [];
  for (let x = -100, i = 0; x < farW; x += R(260, 420), i++)
    horizon.push(<Cloud key={i} x={x} y={R(500, 545)} s={R(1.6, 2.6)} o={0.96} />);
  const farTrees: ReactElement[] = [];
  for (let x = 60, i = 0; x < farW; x += R(140, 380), i++)
    farTrees.push(<Cypress key={i} x={x} y={farHill(x) + 6} s={R(0.22, 0.32)} k={i} color="#9ccc7c" />);

  /* mid hills */
  const midW = worldW * MID + 2600;
  const midTrees: ReactElement[] = [];
  for (let x = 40, i = 0; x < midW; x += R(90, 300), i++) {
    const y = midHill(x) + R(4, 18);
    midTrees.push(
      rnd() < 0.55 ? (
        <Cypress key={i} x={x} y={y} s={R(0.38, 0.55)} k={i} color={i % 2 ? C.midTree : C.midTree2} />
      ) : (
        <RoundTree key={i} x={x} y={y} s={R(0.32, 0.45)} k={i} />
      ),
    );
  }

  /* main world: trees behind road (skip around stations) */
  const trees: ReactElement[] = [];
  for (let x = 120, i = 0; x < worldW; x += R(170, 420), i++) {
    if (nearStop(x, 230) || Math.abs(x - (ROAD_START - 70)) < 90 || Math.abs(x - (roadEnd + 140)) < 150) continue;
    const y = groundTop(x) + R(14, 40);
    trees.push(
      rnd() < 0.6 ? (
        <RoundTree key={i} x={x} y={y} s={R(0.75, 1.15)} k={i} />
      ) : (
        <Cypress key={i} x={x} y={y} s={R(0.7, 1)} k={i} />
      ),
    );
  }

  /* meadow flowers (behind road, small) */
  const meadowFlowers: ReactElement[] = [];
  for (let x = 20, i = 0; x < worldW; x += R(30, 90), i++) {
    const y = R(groundTop(x) + 40, roadY(x) - 46);
    meadowFlowers.push(<Flower key={i} x={x} y={y} kind={Math.floor(R(0, 4))} s={R(0.55, 0.8)} />);
  }

  /* verge below road */
  const verge: ReactElement[] = [];
  for (let x = 0, i = 0; x < worldW; x += R(14, 34), i++) {
    const top = roadY(x) + 52;
    const y = R(top, 990);
    verge.push(
      rnd() < 0.3 ? (
        <Tuft key={i} x={x} y={y + 8} s={R(0.6, 1)} color={rnd() < 0.5 ? "#5aa83a" : "#7cc451"} k={i} />
      ) : (
        <Flower key={i} x={x} y={y} kind={Math.floor(R(0, 4))} s={R(0.8, 1.15)} />
      ),
    );
  }

  /* foreground grass */
  const foreW = worldW * FORE + 400;
  const fore: ReactElement[] = [];
  for (let x = -40, i = 0; x < foreW; x += R(26, 70), i++) {
    fore.push(<Tuft key={`t${i}`} x={x} y={H + 6} s={R(1.6, 2.6)} color={i % 3 ? "#3f8f2a" : "#57a637"} k={i} />);
    if (rnd() < 0.5)
      fore.push(<Flower key={`f${i}`} x={x + R(-10, 20)} y={R(950, 985)} kind={Math.floor(R(0, 4))} s={R(1.3, 1.8)} />);
  }

  /* stations */
  const stations = stops.map((st, i) => {
    const x = stopXs[i];
    const base = groundTop(x) + 46;
    const poleX = BUILD_W[st.kind] + 22;
    const poleH = BUILD_H[st.kind] + 24;
    return { x, base, poleX, poleH, kind: st.kind };
  });

  const finishX = roadEnd + 140;

  return {
    skyClouds,
    horizon,
    farTrees,
    farW,
    midW,
    midTrees,
    trees,
    meadowFlowers,
    verge,
    fore,
    foreW,
    stations,
    finishX,
    startLabel,
    paths: {
      far: areaPath(farHill, -20, farW),
      mid: areaPath(midHill, -20, midW),
      meadow: areaPath(groundTop, -40, worldW + 40),
      front: areaPath((x) => roadY(x) + 30, -40, worldW + 40),
      road: curvePath(roadY, -60, worldW + 60, 12),
    },
  };
}

const SPOKES = Array.from({ length: 12 }, (_, k) => {
  const a = (k * Math.PI) / 6;
  return `M${r1(Math.cos(a) * 4)} ${r1(Math.sin(a) * 4)}L${r1(Math.cos(a + 0.35) * 19)} ${r1(Math.sin(a + 0.35) * 19)}`;
}).join("");

/* ------------------------------------------------------------------ */
/* Engine sound — a synthesised parallel-twin thump (Web Audio)        */
/* ------------------------------------------------------------------ */

class EngineSound {
  private ctx: AudioContext;
  private src: AudioBufferSourceNode;
  private filter: BiquadFilterNode;
  private body: GainNode;
  private intake: GainNode;
  private master: GainNode;
  private noise: AudioBuffer;
  private enabled = false;
  private inView = false;
  private last = 0;
  private peak = 0;
  private suspendTimer: ReturnType<typeof setTimeout> | undefined;

  static create(): EngineSound | null {
    if (typeof window === "undefined") return null;
    const AC =
      window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return null;
    try {
      return new EngineSound(new AC());
    } catch {
      return null;
    }
  }

  private constructor(ctx: AudioContext) {
    this.ctx = ctx;
    const sr = ctx.sampleRate;
    const rnd = mulberry32(7);

    const len = Math.floor(sr * 0.1333);
    const cycle = ctx.createBuffer(1, len, sr);
    const d = cycle.getChannelData(0);
    const fire = (at: number, amp: number) => {
      const start = Math.floor(at * len);
      for (let i = 0; i < len; i++) {
        const t = i / sr;
        const env = Math.exp(-t * 34) * Math.min(1, t / 0.002);
        if (t > 0.01 && env < 0.002) break;
        d[(start + i) % len] +=
          amp *
          env *
          (0.85 * Math.sin(2 * Math.PI * 48 * t) + 0.35 * Math.sin(2 * Math.PI * 96 * t + 1) + 0.45 * (rnd() * 2 - 1));
      }
    };
    fire(0, 1);
    fire(270 / 720, 0.85);
    let peak = 0;
    for (let i = 0; i < len; i++) peak = Math.max(peak, Math.abs(d[i]));
    for (let i = 0; i < len; i++) d[i] /= peak;

    this.noise = ctx.createBuffer(1, sr, sr);
    const n = this.noise.getChannelData(0);
    for (let i = 0; i < n.length; i++) n[i] = rnd() * 2 - 1;

    const curve = new Float32Array(1024);
    for (let i = 0; i < curve.length; i++) {
      const x = (i / (curve.length - 1)) * 2 - 1;
      curve[i] = Math.tanh(2.4 * x) / Math.tanh(2.4);
    }

    this.src = ctx.createBufferSource();
    this.src.buffer = cycle;
    this.src.loop = true;
    const shaper = ctx.createWaveShaper();
    shaper.curve = curve;
    this.filter = ctx.createBiquadFilter();
    this.filter.type = "lowpass";
    this.filter.frequency.value = 380;
    this.filter.Q.value = 0.9;
    this.body = ctx.createGain();
    this.body.gain.value = 0.25;
    this.master = ctx.createGain();
    this.master.gain.value = 0;
    this.src.connect(shaper).connect(this.filter).connect(this.body).connect(this.master).connect(ctx.destination);

    const hiss = ctx.createBufferSource();
    hiss.buffer = this.noise;
    hiss.loop = true;
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = 900;
    bp.Q.value = 0.7;
    this.intake = ctx.createGain();
    this.intake.gain.value = 0;
    hiss.connect(bp).connect(this.intake).connect(this.master);

    this.src.start();
    hiss.start();
  }

  private audible() {
    return this.enabled && this.inView;
  }

  private updateMaster() {
    const now = this.ctx.currentTime;
    clearTimeout(this.suspendTimer);
    if (this.audible()) {
      if (this.ctx.state === "suspended") void this.ctx.resume();
      this.master.gain.setTargetAtTime(0.55, now, 0.2);
    } else {
      this.master.gain.setTargetAtTime(0, now, 0.15);
      this.suspendTimer = setTimeout(() => {
        if (!this.audible() && this.ctx.state === "running") void this.ctx.suspend();
      }, 900);
    }
  }

  setEnabled(on: boolean) {
    const was = this.audible();
    this.enabled = on;
    this.updateMaster();
    if (!was && this.audible()) this.blip();
  }

  setInView(v: boolean) {
    this.inView = v;
    this.updateMaster();
  }

  unlock() {
    if (this.audible() && this.ctx.state === "suspended") void this.ctx.resume();
  }

  pauseForHiddenTab(hidden: boolean) {
    if (hidden) void this.ctx.suspend();
    else if (this.audible()) void this.ctx.resume();
  }

  setThrottle(t: number) {
    if (!this.audible()) return;
    const now = this.ctx.currentTime;
    const up = t > this.last;
    this.last = t;
    this.src.playbackRate.setTargetAtTime(1 + t * 4, now, up ? 0.08 : 0.4);
    this.filter.frequency.setTargetAtTime(380 + t * 2400, now, up ? 0.06 : 0.35);
    this.body.gain.setTargetAtTime(0.25 + 0.75 * t, now, up ? 0.05 : 0.3);
    this.intake.gain.setTargetAtTime(0.05 * t, now, 0.1);
    this.peak = Math.max(this.peak * 0.97, t);
    if (this.peak > 0.55 && t < 0.12) {
      this.peak = 0;
      this.pops();
    }
  }

  blip() {
    const now = this.ctx.currentTime;
    const ramp = (param: AudioParam, hi: number, rest: number) => {
      param.cancelScheduledValues(now);
      param.setValueAtTime(param.value, now);
      param.linearRampToValueAtTime(hi, now + 0.16);
      param.setTargetAtTime(rest, now + 0.2, 0.25);
    };
    ramp(this.src.playbackRate, 2.6, 1);
    ramp(this.filter.frequency, 1800, 380);
    ramp(this.body.gain, 0.9, 0.25);
  }

  private pops() {
    const now = this.ctx.currentTime;
    const count = 2 + Math.floor(Math.random() * 3);
    for (let i = 0; i < count; i++) {
      const at = now + 0.06 + Math.random() * 0.5;
      const src = this.ctx.createBufferSource();
      src.buffer = this.noise;
      const bp = this.ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.value = 500 + Math.random() * 500;
      bp.Q.value = 1;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0, at);
      g.gain.linearRampToValueAtTime(0.35 + Math.random() * 0.4, at + 0.004);
      g.gain.exponentialRampToValueAtTime(0.001, at + 0.06);
      src.connect(bp).connect(g).connect(this.master);
      src.start(at, Math.random() * 0.8, 0.08);
    }
  }

  dispose() {
    clearTimeout(this.suspendTimer);
    void this.ctx.close();
  }
}

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */

export default function NatureJourney({
  stops = DEFAULT_STOPS,
  id = "experience",
  eyebrow = "Career expedition · 2018 → 2026+",
  heading = "Journey",
  startLabel = "2018",
  scrollLength,
  sound,
  onSoundChange,
  showSoundToggle = true,
}: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const skyRef = useRef<HTMLDivElement>(null);
  const sunRef = useRef<HTMLDivElement>(null);
  const cloudsRef = useRef<HTMLDivElement>(null);
  const farRef = useRef<HTMLDivElement>(null);
  const midRef = useRef<HTMLDivElement>(null);
  const mainRef = useRef<HTMLDivElement>(null);
  const foreRef = useRef<HTMLDivElement>(null);
  const bikeRef = useRef<SVGGElement>(null);
  const wheelRefs = useRef<(SVGGElement | null)[]>([]);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const pinRefs = useRef<(HTMLDivElement | null)[]>([]);
  const stationRefs = useRef<(SVGGElement | null)[]>([]);
  const markerRefs = useRef<(SVGGElement | null)[]>([]);
  const dotRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const fillRef = useRef<HTMLDivElement>(null);
  const chipRef = useRef<HTMLSpanElement>(null);
  const finishRef = useRef<SVGGElement>(null);

  const [size, setSize] = useState({ w: 1440, h: 900 });
  const [soundInternal, setSoundInternal] = useState(false);
  const soundOn = sound ?? soundInternal;
  const engineRef = useRef<EngineSound | null>(null);
  const inViewRef = useRef(false);

  const getEngine = () => {
    if (!engineRef.current) {
      engineRef.current = EngineSound.create();
      engineRef.current?.setInView(inViewRef.current);
    }
    return engineRef.current;
  };

  const toggleSound = () => {
    const next = !soundOn;
    if (next) {
      const e = getEngine();
      e?.setEnabled(true);
      e?.unlock();
    }
    if (sound === undefined) setSoundInternal(next);
    onSoundChange?.(next);
  };

  /* sound on/off */
  useEffect(() => {
    if (!soundOn) {
      engineRef.current?.setEnabled(false);
      return;
    }
    const e = getEngine();
    e?.setEnabled(true);
    const unlock = () => e?.unlock();
    window.addEventListener("pointerdown", unlock);
    window.addEventListener("keydown", unlock);
    window.addEventListener("touchstart", unlock, { passive: true });
    return () => {
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
      window.removeEventListener("touchstart", unlock);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [soundOn]);

  /* only rumble while the section is on screen and the tab is visible */
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      inViewRef.current = entry.isIntersecting;
      engineRef.current?.setInView(entry.isIntersecting);
    });
    io.observe(el);
    const onVis = () => engineRef.current?.pauseForHiddenTab(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  useEffect(
    () => () => {
      engineRef.current?.dispose();
      engineRef.current = null;
    },
    [],
  );
  const s = size.h / H;

  const geo = useMemo(() => buildGeometry(stops.length), [stops.length]);
  const scene = useMemo(() => buildScene(geo, stops, startLabel), [geo, stops, startLabel]);

  /* track stage size */
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const update = () => setSize({ w: el.clientWidth, h: el.clientHeight });
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  /* scroll → animation */
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const vw = size.w;
    const vh = size.h;
    const span = geo.roadEnd - ROAD_START;
    let target = 0;
    let current = 0;
    let raf = 0;
    let dir = 1;
    let throttle = 0;

    const read = () => {
      const r = section.getBoundingClientRect();
      const total = section.offsetHeight - window.innerHeight;
      target = total > 0 ? clamp(-r.top / total, 0, 1) : 0;
    };

    const render = (p: number, moving: boolean) => {
      const x = ROAD_START + span * p;
      const y = roadY(x) + 12;
      const ang = (Math.atan(roadSlope(x)) * 180) / Math.PI;
      const maxCam = Math.max(0, geo.worldW * s - vw);
      const cam = clamp(x * s - vw * (vw < 700 ? 0.28 : 0.36), 0, maxCam);

      const tx = (el: HTMLElement | null, f: number) => {
        if (el) el.style.transform = `translate3d(${(-cam * f).toFixed(1)}px,0,0)`;
      };
      tx(mainRef.current, 1);
      tx(foreRef.current, FORE);
      tx(midRef.current, MID);
      tx(farRef.current, FAR);
      tx(cloudsRef.current, CLOUDS);

      bikeRef.current?.setAttribute(
        "transform",
        `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${ang.toFixed(2)}) scale(${dir} 1)`,
      );
      bikeRef.current?.classList.toggle("is-moving", moving);
      const spin = ((((x - ROAD_START) / 25) * 180) / Math.PI) * dir;
      wheelRefs.current.forEach((w) => w?.setAttribute("transform", `rotate(${spin.toFixed(1)})`));

      const [top, bot] = skyAt(p);
      if (skyRef.current) skyRef.current.style.background = `linear-gradient(180deg, ${top} 0%, ${bot} 72%)`;
      if (sunRef.current) {
        const sx = vw * lerp(0.14, 0.82, p);
        const sy = vh * (0.3 - Math.sin(Math.PI * p) * 0.17);
        sunRef.current.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0)`;
      }

      const compact = vw < 700;
      let nearest = -1;
      let best = Infinity;
      geo.stopXs.forEach((sx, i) => {
        const d = x < sx ? (sx - x) * 1.4 : x - sx;
        if (d < best) {
          best = d;
          nearest = i;
        }
      });
      if (best > 620) nearest = -1;

      let last = -1;
      geo.stopXs.forEach((sx, i) => {
        const reached = x >= sx - 30;
        if (reached) last = i;
        const pin = pinRefs.current[i];
        if (pin) pin.style.transform = `translate3d(${(compact ? vw / 2 : sx * s - cam).toFixed(1)}px,0,0)`;
        cardRefs.current[i]?.classList.toggle("is-hidden", compact && i !== nearest);
        cardRefs.current[i]?.classList.toggle("is-near", x >= sx - 560);
        cardRefs.current[i]?.classList.toggle("is-reached", reached);
        stationRefs.current[i]?.classList.toggle("is-reached", reached);
        markerRefs.current[i]?.classList.toggle("is-reached", reached);
        dotRefs.current[i]?.classList.toggle("is-reached", reached);
      });
      const done = p > 0.995;
      finishRef.current?.classList.toggle("is-reached", done);
      if (fillRef.current) fillRef.current.style.transform = `scaleX(${p.toFixed(4)})`;
      if (chipRef.current) {
        chipRef.current.textContent = done
          ? "Still riding · what's next?"
          : last < 0
            ? `${startLabel} · The trip begins`
            : `${stops[last].period} · ${stops[last].title}`;
      }
    };

    const tick = () => {
      const d = target - current;
      const prev = current;
      current = reduce ? target : current + d * 0.12;
      if (Math.abs(target - current) < 0.0002) current = target;
      const step = current - prev;
      if (step > 1e-5) dir = 1;
      else if (step < -1e-5) dir = -1;
      throttle = lerp(throttle, clamp(Math.abs(step) / 0.004, 0, 1), 0.35);
      engineRef.current?.setThrottle(throttle);
      render(current, Math.abs(d) > 0.0008);
      raf = current === target ? 0 : requestAnimationFrame(tick);
      if (!raf) {
        throttle = 0;
        engineRef.current?.setThrottle(0);
        render(current, false);
      }
    };
    const onScroll = () => {
      read();
      if (!raf) raf = requestAnimationFrame(tick);
    };

    read();
    current = target;
    render(current, false);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [s, size.w, size.h, geo, stops, startLabel]);

  const span = geo.roadEnd - ROAD_START;
  const layerStyle = (w: number): CSSProperties => ({ width: w * s, height: "100%" });

  return (
    <section
      id={id}
      ref={sectionRef}
      className="jr-root"
      aria-label="Journey timeline"
      style={{ height: scrollLength ?? `${stops.length * 95 + 120}vh` }}
    >
      <style>{CSS}</style>
      <div className="jr-stage" ref={stageRef}>
        {/* sky + sun + birds */}
        <div className="jr-sky" ref={skyRef} />
        <div className="jr-sun" ref={sunRef}>
          <div className="jr-sun-glow" />
          <div className="jr-sun-core" />
        </div>
        <svg className="jr-birds" viewBox="0 0 120 40" aria-hidden>
          {[
            [0, 10],
            [22, 0],
            [40, 16],
            [64, 6],
          ].map(([bx, by], i) => (
            <path
              key={i}
              className="jr-bird"
              style={{ animationDelay: `${-i * 0.17}s` }}
              d={`M${bx} ${by + 6} Q${bx + 5} ${by} ${bx + 10} ${by + 6} Q${bx + 15} ${by} ${bx + 20} ${by + 6}`}
            />
          ))}
        </svg>

        {/* parallax layers */}
        <div className="jr-layer" ref={cloudsRef} style={layerStyle(geo.worldW * CLOUDS + 3000)}>
          <svg viewBox={`0 0 ${r1(geo.worldW * CLOUDS + 3000)} ${H}`} preserveAspectRatio="none">
            {scene.skyClouds}
          </svg>
        </div>
        <div className="jr-layer" ref={farRef} style={layerStyle(scene.farW)}>
          <svg viewBox={`0 0 ${r1(scene.farW)} ${H}`} preserveAspectRatio="none">
            {scene.horizon}
            <path d={scene.paths.far} fill={C.far} />
            {scene.farTrees}
          </svg>
        </div>
        <div className="jr-layer" ref={midRef} style={layerStyle(scene.midW)}>
          <svg viewBox={`0 0 ${r1(scene.midW)} ${H}`} preserveAspectRatio="none">
            <path d={scene.paths.mid} fill={C.mid} />
            {scene.midTrees}
          </svg>
        </div>

        {/* main world */}
        <div className="jr-layer" ref={mainRef} style={layerStyle(geo.worldW)}>
          <svg viewBox={`0 0 ${geo.worldW} ${H}`} preserveAspectRatio="none">
            <defs>
              <linearGradient id="jr-meadow" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor={C.meadowTop} />
                <stop offset="0.35" stopColor={C.meadowBot} />
              </linearGradient>
              <linearGradient id="jr-front" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0.75" stopColor={C.front} />
                <stop offset="1" stopColor={C.frontBot} />
              </linearGradient>
            </defs>

            <path d={scene.paths.meadow} fill="url(#jr-meadow)" />
            {scene.trees}

            {/* start sign */}
            <g transform={`translate(${ROAD_START - 70} ${r1(groundTop(ROAD_START - 70) + 44)})`}>
              <rect x="-4" y="-96" width="8" height="96" fill={C.trunk} />
              <rect x="-62" y="-104" width="124" height="44" rx="6" fill="#fff8e8" stroke={C.trunk} strokeWidth="4" />
              <text x="0" y="-77" textAnchor="middle" className="jr-svgtext" fontSize="17" fill={C.ink}>
                START · {startLabel}
              </text>
            </g>

            {/* stations */}
            {scene.stations.map((st, i) => (
              <g
                key={i}
                ref={(el) => {
                  stationRefs.current[i] = el;
                }}
                className="jr-station"
                transform={`translate(${st.x} ${r1(st.base)})`}
              >
                <Building kind={st.kind} />
                <path d={`M${st.poleX} 0 V${-st.poleH}`} stroke="#9aa3ad" strokeWidth="4" />
                <circle cx={st.poleX} cy={-st.poleH - 3} r="4" fill="#f6c21c" />
                <g className="jr-flag" style={{ ["--drop"]: `${st.poleH - 36}px` } as CSSProperties}>
                  <path
                    className="jr-flag-cloth"
                    d={`M${st.poleX + 2} ${-st.poleH + 2} L${st.poleX + 50} ${-st.poleH + 14} L${st.poleX + 2} ${-st.poleH + 28}Z`}
                    fill={C.red}
                  />
                </g>
              </g>
            ))}

            {scene.meadowFlowers}

            {/* road */}
            <path d={scene.paths.front} fill="url(#jr-front)" />
            <path d={scene.paths.road} stroke={C.shoulder} strokeWidth="96" fill="none" />
            <path d={scene.paths.road} stroke={C.asphalt} strokeWidth="76" fill="none" />
            <path
              d={scene.paths.road}
              stroke="#fff"
              strokeOpacity=".08"
              strokeWidth="60"
              fill="none"
              transform="translate(0 -6)"
            />
            <path d={scene.paths.road} stroke={C.dash} strokeWidth="4" strokeDasharray="28 24" fill="none" />

            {/* road markers */}
            {geo.stopXs.map((sx, i) => (
              <g
                key={i}
                ref={(el) => {
                  markerRefs.current[i] = el;
                }}
                className="jr-marker"
                transform={`translate(${sx} ${r1(roadY(sx) - 4)})`}
              >
                <circle r="21" />
                <text y="5.5" textAnchor="middle" className="jr-svgtext" fontSize="15" fill="#fff">
                  {String(i + 1).padStart(2, "0")}
                </text>
              </g>
            ))}

            {/* finish */}
            <g
              ref={finishRef}
              className="jr-finish"
              transform={`translate(${r1(scene.finishX)} ${r1(roadY(scene.finishX) - 30)})`}
            >
              <rect x="-74" y="-170" width="7" height="170" fill="#cbd5e1" />
              <rect x="67" y="-170" width="7" height="170" fill="#cbd5e1" />
              <rect x="-84" y="-206" width="168" height="44" rx="8" fill={C.ink} />
              <text x="0" y="-178" textAnchor="middle" className="jr-svgtext" fontSize="16" fill="#fff">
                WHAT&apos;S NEXT →
              </text>
              {Array.from({ length: 12 }).map((_, i) => (
                <rect key={i} x={-84 + i * 14} y="-162" width="14" height="10" fill={i % 2 ? "#fff" : C.ink} />
              ))}
            </g>

            {/* bike — red café racer */}
            <g ref={bikeRef} className="jr-bike" transform={`translate(${ROAD_START} ${r1(roadY(ROAD_START) + 12)})`}>
              <ellipse cx="0" cy="2" rx="78" ry="7" fill="rgba(0,0,0,.2)" />
              <g className="jr-speed" stroke="#fff" strokeWidth="3" strokeLinecap="round">
                <path d="M-130 -40 H-100" />
                <path d="M-142 -64 H-106" />
                <path d="M-124 -88 H-102" />
              </g>
              <g className="jr-puffs" fill="#e5e7eb">
                <circle cx="-76" cy="-21" r="6" />
                <circle cx="-76" cy="-21" r="5" />
                <circle cx="-76" cy="-21" r="4.5" />
              </g>
              <g className="jr-bike-body">
                {[-48, 50].map((wx, i) => (
                  <g key={wx} transform={`translate(${wx} -25)`}>
                    <circle r="25" fill="#1b1c1f" />
                    <circle r="19.5" fill="none" stroke="#d6dbe1" strokeWidth="2.5" />
                    <g
                      ref={(el) => {
                        wheelRefs.current[i] = el;
                      }}
                    >
                      <path d={SPOKES} stroke="#b4bbc4" strokeWidth="0.9" />
                    </g>
                    <circle r="5" fill="#d6dbe1" />
                    <circle r="2" fill="#6b7280" />
                  </g>
                ))}
                <path
                  d="M24 -40 A30 30 0 0 1 73 -44"
                  stroke={C.red}
                  strokeWidth="5"
                  fill="none"
                  strokeLinecap="round"
                />
                <path
                  d="M-76 -35 A30 30 0 0 1 -43 -54"
                  stroke={C.red}
                  strokeWidth="4"
                  fill="none"
                  strokeLinecap="round"
                />
                <path d="M-48 -25 L-10 -36" stroke="#26282c" strokeWidth="6" strokeLinecap="round" />
                <path d="M-46 -27 L-40 -60" stroke="#8b929c" strokeWidth="5" strokeLinecap="round" />
                <path
                  d="M-46.5 -32 l6 -2 l-5 -3 l6 -2 l-5 -3 l6 -2 l-5 -3 l6 -2 l-5 -3 l6 -2"
                  stroke="#eef0f3"
                  strokeWidth="1.6"
                  fill="none"
                />
                <path
                  d="M32 -72 L14 -34 M32 -72 L-48 -60 M-12 -36 L-26 -60"
                  stroke="#26282c"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  fill="none"
                />
                <path d="M50 -25 L33 -76" stroke="#c9ced6" strokeWidth="6" strokeLinecap="round" />
                <path d="M47 -34 L39 -60" stroke="#8b929c" strokeWidth="1.6" />
                <rect x="-18" y="-40" width="38" height="18" rx="7" fill="#2b2d31" />
                <circle cx="-6" cy="-31" r="7.5" fill="#c9ced6" />
                <circle cx="-6" cy="-31" r="3" fill="#9aa1ab" />
                <g transform="rotate(10 2 -48)">
                  <rect x="-10" y="-62" width="26" height="24" rx="3" fill="#bfc5cd" />
                  {[-58, -54, -50, -46, -42].map((fy) => (
                    <path key={fy} d={`M-12 ${fy} H18`} stroke="#8b929c" strokeWidth="1.6" />
                  ))}
                </g>
                <path
                  d="M16 -46 C30 -38 26 -22 10 -21 L-24 -22"
                  stroke="#d6dbe1"
                  strokeWidth="4.5"
                  fill="none"
                  strokeLinecap="round"
                />
                <path
                  d="M12 -43 C24 -34 20 -16 6 -15 L-24 -15"
                  stroke="#c3c9d1"
                  strokeWidth="4.5"
                  fill="none"
                  strokeLinecap="round"
                />
                <path d="M-22 -22 L-72 -25" stroke="#d6dbe1" strokeWidth="8" strokeLinecap="round" />
                <path d="M-22 -15 L-72 -17" stroke="#c3c9d1" strokeWidth="8" strokeLinecap="round" />
                <path
                  d="M-26 -24.5 L-68 -26.8"
                  stroke="#fff"
                  strokeOpacity=".75"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <path d="M-16 -60 C-14 -74 4 -82 22 -78 C30 -76 33 -70 31 -64 C18 -60 0 -58 -16 -60Z" fill={C.red} />
                <path
                  d="M-8 -71 C2 -77 14 -78 22 -75"
                  stroke="#fff"
                  strokeOpacity=".45"
                  strokeWidth="2.5"
                  fill="none"
                  strokeLinecap="round"
                />
                <path d="M-50 -62 C-40 -67 -26 -65 -16 -62 L-17 -58 L-50 -57Z" fill="#141518" />
                <path d="M-68 -57 C-68 -70 -58 -74 -50 -66 L-48 -57Z" fill={C.red} />
                <rect x="-73" y="-62" width="5" height="5" rx="1.5" fill="#f97316" />
                <path d="M31 -75 L20 -72" stroke="#141518" strokeWidth="4" strokeLinecap="round" />
                <rect x="36" y="-85" width="8" height="5" rx="2" fill="#26282c" />
                <circle cx="44" cy="-70" r="9" fill="#fef3c7" stroke="#d6dbe1" strokeWidth="3" />
                <circle cx="42" cy="-72" r="3" fill="#fff" />
                <path
                  d="M-30 -62 L-4 -60 L-16 -34"
                  stroke="#1e293b"
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
                <path d="M-18 -32 L-6 -32" stroke="#111" strokeWidth="7" strokeLinecap="round" />
                <path d="M-30 -66 L2 -92" stroke="#3a2a22" strokeWidth="18" strokeLinecap="round" />
                <path d="M-24 -75 L-2 -92" stroke={C.red} strokeWidth="3.5" strokeLinecap="round" />
                <path
                  d="M2 -88 L12 -74 L22 -74"
                  stroke="#3a2a22"
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
                <circle cx="14" cy="-102" r="13" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
                <path d="M1 -106 A13 13 0 0 1 26 -106" stroke={C.red} strokeWidth="4.5" fill="none" />
                <path d="M18 -102 H27 Q27 -95 20 -95Z" fill="#1e293b" />
              </g>
            </g>

            {scene.verge}
          </svg>
        </div>

        <div className="jr-layer jr-fore" ref={foreRef} style={layerStyle(scene.foreW)}>
          <svg viewBox={`0 0 ${r1(scene.foreW)} ${H}`} preserveAspectRatio="none">
            {scene.fore}
          </svg>
        </div>

        <div className="jr-cards">
          {stops.map((st, i) => (
            <div
              key={i}
              className="jr-pin"
              ref={(el) => {
                pinRefs.current[i] = el;
              }}
            >
              <div
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                className="jr-card"
              >
                <div className="jr-card-head">
                  <span className="jr-card-label">
                    Waypoint {String(i + 1).padStart(2, "0")} · {st.label}
                  </span>
                  <span className="jr-card-period">{st.period}</span>
                </div>
                <h3 className="jr-card-title">{st.title}</h3>
                <ul className="jr-card-points">
                  {st.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
                {st.note && <p className="jr-card-note">{st.note}</p>}
                <span className="jr-badge">✓ Reached</span>
              </div>
            </div>
          ))}
        </div>

        {/* HUD */}
        <header className="jr-head">
          <p className="jr-eyebrow">
            <span className="jr-dot" /> {eyebrow}
          </p>
          <h2 className="jr-title">{heading}</h2>
        </header>
        <div className="jr-tr">
          {showSoundToggle && (
            <button
              type="button"
              className={`jr-sound${soundOn ? " is-on" : ""}`}
              onClick={toggleSound}
              aria-pressed={soundOn}
              aria-label={soundOn ? "Turn engine sound off" : "Turn engine sound on"}
            >
              <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden>
                <path d="M4 9v6h4l5 4V5L8 9H4Z" fill="currentColor" />
                {soundOn ? (
                  <path
                    d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12"
                    stroke="currentColor"
                    strokeWidth="2"
                    fill="none"
                    strokeLinecap="round"
                  />
                ) : (
                  <path d="M16 9l5 6M21 9l-5 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                )}
              </svg>
              <span>{soundOn ? "Engine on" : "Engine off"}</span>
              <span className="jr-eq" aria-hidden>
                <i />
                <i />
                <i />
              </span>
            </button>
          )}
          <span className="jr-hint">Scroll to ride →</span>
        </div>
        <div className="jr-hud">
          <span className="jr-chip">
            <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden>
              <path
                d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z"
                fill={C.red}
              />
            </svg>
            <span ref={chipRef}>{startLabel} · The trip begins</span>
          </span>
          <div className="jr-track">
            <div className="jr-fill" ref={fillRef} />
            {geo.stopXs.map((sx, i) => (
              <span
                key={i}
                ref={(el) => {
                  dotRefs.current[i] = el;
                }}
                className="jr-track-dot"
                style={{ left: `${((sx - ROAD_START) / span) * 100}%` }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Styles (scoped by the jr- prefix)                                   */
/* ------------------------------------------------------------------ */

const CSS = `
.jr-root{position:relative;width:100%;background:#86cdf0}
.jr-stage{position:sticky;top:0;height:100vh;height:100svh;width:100%;overflow:hidden;isolation:isolate}
.jr-sky{position:absolute;inset:0;background:linear-gradient(180deg,#86cdf0 0%,#fde4c8 72%)}
.jr-layer{position:absolute;top:0;left:0;will-change:transform}
.jr-layer>svg{display:block;width:100%;height:100%;overflow:visible}
.jr-fore{pointer-events:none}
.jr-sun{position:absolute;left:0;top:0;width:0;height:0;will-change:transform}
.jr-sun-core{position:absolute;width:86px;height:86px;left:-43px;top:-43px;border-radius:50%;
  background:radial-gradient(circle at 40% 38%,#fffdf3 0%,#fff6d6 55%,#ffe7a8 100%);box-shadow:0 0 40px 10px rgba(255,240,190,.7)}
.jr-sun-glow{position:absolute;width:260px;height:260px;left:-130px;top:-130px;border-radius:50%;
  background:radial-gradient(circle,rgba(255,248,215,.65) 0%,rgba(255,248,215,0) 65%);animation:jr-pulse 6s ease-in-out infinite}
.jr-birds{position:absolute;top:16%;left:0;width:90px;animation:jr-fly 38s linear infinite}
.jr-bird{fill:none;stroke:#3b4a5a;stroke-width:1.6;stroke-linecap:round;transform-box:fill-box;transform-origin:50% 100%;animation:jr-flap .5s ease-in-out infinite alternate}
.jr-drift{animation:jr-drift 30s ease-in-out infinite alternate}
.jr-tree{transform-box:fill-box;transform-origin:50% 100%;animation:jr-tree 5s ease-in-out infinite alternate}
.jr-sway{transform-box:fill-box;transform-origin:50% 100%;animation:jr-sway 2.6s ease-in-out infinite alternate}

.jr-svgtext{font-family:inherit;font-weight:800;letter-spacing:.06em}
.jr-marker circle{fill:#1f2328;stroke:#fff;stroke-width:3;transition:fill .4s}
.jr-marker.is-reached circle{fill:${C.red}}
.jr-flag{transform:translateY(var(--drop));transition:transform 1.1s cubic-bezier(.2,.8,.2,1)}
.jr-station.is-reached .jr-flag{transform:translateY(0)}
.jr-flag-cloth{transform-box:fill-box;transform-origin:0 50%;animation:jr-wave 1.2s ease-in-out infinite alternate}

.jr-speed,.jr-puffs{opacity:0;transition:opacity .3s}
.jr-bike.is-moving .jr-speed{opacity:.75}
.jr-bike.is-moving .jr-puffs{opacity:1}
.jr-puffs circle{transform-box:fill-box;transform-origin:center;animation:jr-puff .9s linear infinite}
.jr-puffs circle:nth-child(2){animation-delay:-.3s}
.jr-puffs circle:nth-child(3){animation-delay:-.6s}
.jr-bike.is-moving .jr-bike-body{animation:jr-bob .16s ease-in-out infinite alternate}

.jr-cards{position:absolute;inset:0;pointer-events:none}
.jr-pin{position:absolute;left:0;top:clamp(150px,19vh,200px);width:0;will-change:transform}
.jr-card{position:absolute;left:0;top:0;pointer-events:auto;width:min(300px,78vw);padding:16px 18px 14px;border-radius:18px;
  background:rgba(255,255,255,.8);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);
  border:1px solid rgba(255,255,255,.9);box-shadow:0 22px 40px -22px rgba(25,60,25,.55);color:#1c2a22;
  transform:translate(-50%,16px) scale(.96);opacity:.45;filter:saturate(.4);
  transition:opacity .6s ease,transform .6s cubic-bezier(.2,.8,.2,1),filter .6s ease,border-color .4s}
.jr-card::after{content:"";position:absolute;left:50%;bottom:-9px;width:16px;height:16px;transform:translateX(-50%) rotate(45deg);
  background:inherit;border-right:1px solid rgba(255,255,255,.9);border-bottom:1px solid rgba(255,255,255,.9)}
.jr-card.is-near{opacity:1;transform:translate(-50%,0) scale(1);filter:none}
.jr-card.is-reached{border-top:3px solid ${C.red}}
.jr-card.is-hidden{opacity:0;transform:translate(-50%,24px) scale(.94);pointer-events:none}
.jr-card-head{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px}
.jr-card-label{font-size:10px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#5b6b63}
.jr-card-period{font-size:12px;font-weight:600;padding:3px 8px;border-radius:999px;background:rgba(15,23,42,.07);white-space:nowrap}
.jr-card-title{margin:0 0 8px;font-size:21px;line-height:1.15;font-weight:800;font-style:italic;text-transform:uppercase;letter-spacing:-.01em;color:${C.ink}}
.jr-card-points{list-style:none;margin:0;padding:0;display:grid;gap:4px}
.jr-card-points li{position:relative;padding-left:14px;font-size:12.5px;font-weight:600;letter-spacing:.04em;text-transform:uppercase;color:#334155}
.jr-card-points li::before{content:"";position:absolute;left:0;top:.45em;width:6px;height:6px;background:${C.red};border-radius:1px}
.jr-card-note{margin:10px 0 0;padding-top:10px;border-top:1px solid rgba(15,23,42,.1);font-size:12.5px;line-height:1.5;color:#475569}
.jr-badge{position:absolute;top:-11px;right:14px;font-size:10px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;
  color:#fff;background:${C.red};padding:4px 8px;border-radius:999px;opacity:0;transform:translateY(6px) scale(.8);transition:all .4s cubic-bezier(.2,.8,.2,1)}
.jr-card.is-reached .jr-badge{opacity:1;transform:none}

.jr-head{position:absolute;top:clamp(16px,4vh,36px);left:clamp(18px,5vw,72px);pointer-events:none;color:${C.ink}}
.jr-eyebrow{margin:0 0 4px;font-size:11px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;display:flex;align-items:center;gap:8px;opacity:.75}
.jr-dot{width:8px;height:8px;border-radius:50%;background:${C.red};display:inline-block}
.jr-title{margin:0;font-size:clamp(40px,6vw,76px);line-height:.95;font-weight:500;letter-spacing:-.03em;text-transform:uppercase}
.jr-title::after{content:"";display:block;margin-top:10px;width:100%;height:4px;border-radius:4px;background:${C.red}}
.jr-tr{position:absolute;top:clamp(20px,4.5vh,42px);right:clamp(18px,5vw,72px);display:flex;gap:8px;align-items:center}
.jr-hint,.jr-sound{font:inherit;font-size:11px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;
  color:${C.ink};background:rgba(255,255,255,.65);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);padding:9px 14px;border-radius:999px;border:1px solid rgba(255,255,255,.9)}
.jr-sound{display:inline-flex;align-items:center;gap:7px;cursor:pointer;transition:background .2s,color .2s,transform .15s}
.jr-sound:hover{background:rgba(255,255,255,.9)}
.jr-sound:active{transform:scale(.96)}
.jr-sound:focus-visible{outline:2px solid ${C.red};outline-offset:2px}
.jr-sound.is-on{background:${C.ink};color:#fff;border-color:${C.ink}}
.jr-eq{display:none;align-items:flex-end;gap:2px;height:10px}
.jr-sound.is-on .jr-eq{display:inline-flex}
.jr-eq i{width:2px;height:100%;background:${C.red};border-radius:1px;animation:jr-eq .5s ease-in-out infinite alternate}
.jr-eq i:nth-child(2){animation-delay:-.2s}
.jr-eq i:nth-child(3){animation-delay:-.35s}
.jr-hud{position:absolute;left:50%;bottom:clamp(14px,3vh,28px);transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:10px;width:min(560px,86vw);pointer-events:none}
.jr-chip{display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:${C.ink};
  background:rgba(255,255,255,.85);padding:7px 12px;border-radius:999px;box-shadow:0 8px 20px -12px rgba(0,0,0,.4)}
.jr-track{position:relative;width:100%;height:4px;border-radius:4px;background:rgba(255,255,255,.55)}
.jr-fill{position:absolute;inset:0;border-radius:4px;background:${C.red};transform-origin:0 50%;transform:scaleX(0)}
.jr-track-dot{position:absolute;top:50%;width:12px;height:12px;margin:-6px 0 0 -6px;border-radius:50%;background:#fff;border:2px solid #94a3b8;transition:all .3s}
.jr-track-dot.is-reached{border-color:${C.red};background:${C.red};box-shadow:0 0 0 4px rgba(200,16,46,.2)}

@keyframes jr-pulse{50%{transform:scale(1.08);opacity:.85}}
@keyframes jr-fly{from{transform:translateX(-12vw)}to{transform:translateX(112vw)}}
@keyframes jr-flap{to{transform:scaleY(.35)}}
@keyframes jr-drift{from{transform:translateX(-70px)}to{transform:translateX(70px)}}
@keyframes jr-tree{from{transform:rotate(-1.2deg)}to{transform:rotate(1.2deg)}}
@keyframes jr-sway{from{transform:skewX(-6deg)}to{transform:skewX(6deg)}}
@keyframes jr-wave{from{transform:scaleX(1) skewY(0)}to{transform:scaleX(.86) skewY(4deg)}}
@keyframes jr-puff{from{transform:translate(0,0) scale(.6);opacity:.9}to{transform:translate(-40px,-14px) scale(1.8);opacity:0}}
@keyframes jr-bob{to{transform:translateY(-1.4px)}}
@keyframes jr-eq{from{transform:scaleY(.3)}to{transform:scaleY(1)}}

@media (prefers-reduced-motion: reduce){
  .jr-root *{animation:none!important;transition:none!important}
}
@media (max-width:768px){
  .jr-root,.jr-root *{max-width:none}
  .jr-head{top:86px;left:16px}
  .jr-tr{top:84px;right:16px}
  .jr-pin{top:clamp(185px,26vh,230px)}
}
@media (max-width:640px){
  .jr-hint{display:none}
  .jr-eyebrow{font-size:9.5px;letter-spacing:.14em;gap:6px;max-width:calc(100vw - 150px);flex-wrap:wrap}
  .jr-title{font-size:clamp(32px,9vw,44px)}
  .jr-title::after{margin-top:6px;height:3px}
  .jr-sound{padding:7px 10px;font-size:10px;letter-spacing:.12em;gap:5px}
  .jr-card{width:min(296px,88vw);padding:13px 15px 12px;border-radius:15px}
  .jr-card-title{font-size:18px;margin-bottom:6px}
  .jr-card-points li{font-size:11.5px}
  .jr-card-note{margin-top:8px;padding-top:8px;font-size:12px}
  .jr-hud{width:min(560px,90vw);bottom:16px;gap:8px}
  .jr-chip{font-size:10.5px;padding:6px 10px;max-width:100%}
  .jr-chip span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
}
`;
