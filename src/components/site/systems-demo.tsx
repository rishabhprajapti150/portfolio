"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Pause, Play, Plus, Zap, RotateCcw } from "lucide-react";

/* =========================================================================
   "How my systems work" — two small live simulations of Rishabh's real work.
   1) MoRTH: complaints come in, go to PIU, and move up RO → HOD → Ministry
      if they are not solved in time.
   2) Instafeez: payments go through RabbitMQ. When the ERP server goes
      down, payments wait in the queue and nothing is lost.
   ========================================================================= */

type Pt = { x: number; y: number };
type Move = { from: Pt; to: Pt; start: number; dur: number };

const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
const lerp = (a: Pt, b: Pt, t: number): Pt => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
const rand = (a: number, b: number) => a + Math.random() * (b - a);

function movePos(m: Move, now: number) {
  const t = Math.min(1, Math.max(0, (now - m.start) / m.dur));
  return lerp(m.from, m.to, ease(t));
}

/* --------------------------- shared SVG bits --------------------------- */

function Box({
  p,
  w,
  h,
  label,
  sub,
  tone = "default",
}: {
  p: Pt;
  w: number;
  h: number;
  label: string;
  sub?: string;
  tone?: "default" | "dark" | "green" | "red" | "muted";
}) {
  const styles = {
    default: { fill: "#ffffff", stroke: "#d4d4d8", text: "#18181b", sub: "#71717a" },
    dark: { fill: "#18181b", stroke: "#18181b", text: "#ffffff", sub: "#a1a1aa" },
    green: { fill: "#f0fdf4", stroke: "#86efac", text: "#166534", sub: "#15803d" },
    red: { fill: "#fef2f2", stroke: "#fca5a5", text: "#991b1b", sub: "#b91c1c" },
    muted: { fill: "#fafafa", stroke: "#e4e4e7", text: "#3f3f46", sub: "#71717a" },
  }[tone];
  return (
    <g>
      <rect
        x={p.x - w / 2}
        y={p.y - h / 2}
        width={w}
        height={h}
        rx={10}
        fill={styles.fill}
        stroke={styles.stroke}
        style={{ transition: "fill .3s, stroke .3s" }}
      />
      <text
        x={p.x}
        y={sub ? p.y - 3 : p.y + 4}
        textAnchor="middle"
        fontSize={12.5}
        fontWeight={600}
        fill={styles.text}
      >
        {label}
      </text>
      {sub && (
        <text x={p.x} y={p.y + 12} textAnchor="middle" fontSize={10} fill={styles.sub}>
          {sub}
        </text>
      )}
    </g>
  );
}

function Line({
  a,
  b,
  dashed,
  label,
  labelDy = 0,
}: {
  a: Pt;
  b: Pt;
  dashed?: boolean;
  label?: string;
  labelDy?: number;
}) {
  const m = lerp(a, b, 0.5);
  const mid = { x: m.x, y: m.y + labelDy };
  return (
    <g>
      <line
        x1={a.x}
        y1={a.y}
        x2={b.x}
        y2={b.y}
        stroke={dashed ? "#e4e4e7" : "#d4d4d8"}
        strokeWidth={1.5}
        strokeDasharray={dashed ? "4 4" : undefined}
      />
      {label && (
        <g>
          <rect x={mid.x - 22} y={mid.y - 9} width={44} height={18} rx={9} fill="#ffffff" stroke="#e4e4e7" />
          <text x={mid.x} y={mid.y + 4} textAnchor="middle" fontSize={10} fill="#52525b">
            {label}
          </text>
        </g>
      )}
    </g>
  );
}

type Alert = { id: number; text: string; p: Pt; t0: number };

function Alerts({ alerts, now }: { alerts: Alert[]; now: number }) {
  return (
    <>
      {alerts.map((a) => {
        const t = (now - a.t0) / 1600;
        if (t > 1) return null;
        return (
          <g key={a.id} opacity={1 - t} transform={`translate(0 ${-14 * t})`}>
            <rect x={a.p.x - 62} y={a.p.y - 11} width={124} height={20} rx={10} fill="#18181b" />
            <text x={a.p.x} y={a.p.y + 3} textAnchor="middle" fontSize={10} fill="#ffffff">
              {a.text}
            </text>
          </g>
        );
      })}
    </>
  );
}

/* ------------------------------ the clock ------------------------------ */

// Runs a "simulation clock" that only moves while playing and visible.
function useSimClock(playing: boolean, visible: boolean, onTick: (now: number) => void) {
  const simNow = useRef(0);
  const last = useRef<number | null>(null);
  const [, setFrame] = useState(0);
  const tickRef = useRef(onTick);
  tickRef.current = onTick;

  useEffect(() => {
    if (!playing || !visible) {
      last.current = null;
      return;
    }
    let raf = 0;
    const loop = (t: number) => {
      if (last.current !== null) {
        simNow.current += Math.min(64, t - last.current);
        tickRef.current(simNow.current);
        setFrame((f) => (f + 1) % 1_000_000);
      }
      last.current = t;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [playing, visible]);

  return simNow;
}

/* ============================ 1) MoRTH flow ============================ */

const LEVELS = ["PIU", "RO", "HOD", "Ministry"];
const LEVEL_WAIT = [2800, 2100, 1300, 2000]; // demo time for 7 / 5 / 2 days, then Ministry
const DAYS = ["7 days", "5 days", "2 days"];
const SOLVE_CHANCE = [0.6, 0.6, 0.65, 1];
const SOURCES = ["Twitter / X", "YouTube", "Instagram"];
const LEVEL_COLORS = ["#18181b", "#d97706", "#ea580c", "#dc2626"];

type Complaint = {
  id: number;
  stage: "toAdmin" | "atAdmin" | "toLevel" | "waiting" | "toSolved";
  level: number;
  move?: Move;
  waitStart: number;
  waitDur: number;
  solveAt: number | null;
};

function morthLayout(vertical: boolean) {
  if (!vertical) {
    return {
      w: 760,
      h: 330,
      src: [80, 158, 236].map((y) => ({ x: 62, y })),
      srcW: 104,
      admin: { x: 210, y: 158 },
      levels: [345, 465, 585, 700].map((x) => ({ x, y: 110 })),
      levelW: 92,
      solved: { x: 522, y: 272 },
      solvedW: 330,
      waitOffset: (i: number) => ({ x: ((i % 5) - 2) * 13, y: 36 + Math.floor(i / 5) * 13 }),
    };
  }
  return {
    w: 360,
    h: 650,
    src: [65, 180, 295].map((x) => ({ x, y: 40 })),
    srcW: 96,
    admin: { x: 180, y: 130 },
    levels: [245, 355, 465, 575].map((y) => ({ x: 120, y })),
    levelW: 110,
    solved: { x: 300, y: 410 },
    solvedW: 96,
    waitOffset: (i: number) => ({ x: 74 + (i % 3) * 13, y: -10 + Math.floor(i / 3) * 13 }),
  };
}

function MorthDemo({ vertical, visible }: { vertical: boolean; visible: boolean }) {
  const L = morthLayout(vertical);
  const [playing, setPlaying] = useState(true);
  const sim = useRef({
    items: [] as Complaint[],
    alerts: [] as Alert[],
    nextId: 1,
    lastSpawn: -10_000,
    stats: { total: 0, solved: 0, escalated: 0 },
  });

  const spawn = useCallback(
    (now: number) => {
      const s = sim.current;
      const src = Math.floor(Math.random() * SOURCES.length);
      s.items.push({
        id: s.nextId++,
        stage: "toAdmin",
        level: 0,
        move: { from: L.src[src], to: L.admin, start: now, dur: 900 },
        waitStart: 0,
        waitDur: 0,
        solveAt: null,
      });
      s.stats.total++;
    },
    [L]
  );

  const tick = useCallback(
    (now: number) => {
      const s = sim.current;
      if (now - s.lastSpawn > 1500) {
        spawn(now);
        s.lastSpawn = now;
      }
      const keep: Complaint[] = [];
      for (const c of s.items) {
        const arrived = c.move && now >= c.move.start + c.move.dur;
        if (c.stage === "toAdmin" && arrived) {
          c.stage = "atAdmin";
          c.waitStart = now;
          c.waitDur = 600;
          c.move = undefined;
        } else if (c.stage === "atAdmin" && now >= c.waitStart + c.waitDur) {
          c.stage = "toLevel";
          c.level = 0;
          c.move = { from: L.admin, to: L.levels[0], start: now, dur: 800 };
        } else if (c.stage === "toLevel" && arrived) {
          c.stage = "waiting";
          c.move = undefined;
          c.waitStart = now;
          c.waitDur = LEVEL_WAIT[c.level];
          c.solveAt = Math.random() < SOLVE_CHANCE[c.level] ? now + rand(0.35, 0.95) * c.waitDur : null;
        } else if (c.stage === "waiting") {
          if (c.solveAt !== null && now >= c.solveAt) {
            c.stage = "toSolved";
            c.move = { from: L.levels[c.level], to: L.solved, start: now, dur: 900 };
          } else if (c.solveAt === null && now >= c.waitStart + c.waitDur && c.level < 3) {
            c.level++;
            s.stats.escalated++;
            s.alerts.push({
              id: s.nextId++,
              text: `Email + SMS → ${LEVELS[c.level]}`,
              p: { x: L.levels[c.level].x, y: L.levels[c.level].y - 38 },
              t0: now,
            });
            c.stage = "toLevel";
            c.move = { from: L.levels[c.level - 1], to: L.levels[c.level], start: now, dur: 700 };
          }
        } else if (c.stage === "toSolved" && arrived) {
          s.stats.solved++;
          continue; // remove
        }
        keep.push(c);
      }
      s.items = keep;
      s.alerts = s.alerts.filter((a) => now - a.t0 < 1600);
    },
    [L, spawn]
  );

  const now = useSimClock(playing, visible, tick).current;
  const s = sim.current;

  // where each complaint is drawn
  const waitingIndex = [0, 0, 0, 0];
  const dots = s.items.map((c) => {
    let p: Pt;
    let progress: number | null = null;
    if (c.move) p = movePos(c.move, now);
    else if (c.stage === "atAdmin") p = L.admin;
    else {
      const i = waitingIndex[c.level]++;
      const o = L.waitOffset(i);
      p = { x: L.levels[c.level].x + o.x, y: L.levels[c.level].y + o.y };
      progress = Math.min(1, (now - c.waitStart) / c.waitDur);
    }
    const color = c.stage === "toSolved" ? "#16a34a" : LEVEL_COLORS[c.level];
    return { id: c.id, p, color, progress };
  });

  return (
    <div>
      <svg viewBox={`0 0 ${L.w} ${L.h}`} className="w-full" role="img" aria-label="Animation of complaints moving from PIU up to the Ministry">
        {/* lines */}
        {L.src.map((p, i) => (
          <Line key={i} a={p} b={L.admin} />
        ))}
        <Line a={L.admin} b={L.levels[0]} />
        {L.levels.slice(0, 3).map((p, i) => (
          <Line key={i} a={p} b={L.levels[i + 1]} label={DAYS[i]} labelDy={vertical ? 0 : -36} />
        ))}
        {L.levels.map((p, i) => (
          <Line key={`s${i}`} a={p} b={L.solved} dashed />
        ))}

        {/* boxes */}
        {L.src.map((p, i) => (
          <Box key={SOURCES[i]} p={p} w={L.srcW} h={30} label={vertical ? SOURCES[i].split(" ")[0] : SOURCES[i]} tone="muted" />
        ))}
        <Box p={L.admin} w={110} h={44} label="Super Admin" sub="checks + assigns" tone="dark" />
        {L.levels.map((p, i) => (
          <Box
            key={LEVELS[i]}
            p={p}
            w={L.levelW}
            h={44}
            label={LEVELS[i]}
            sub={i === 0 ? "first office" : i === 3 ? "last level" : "senior officer"}
          />
        ))}
        <Box
          p={L.solved}
          w={L.solvedW}
          h={vertical ? 64 : 40}
          label={`✔ Solved: ${s.stats.solved}`}
          sub={vertical ? "with proof" : "officer uploads proof, then closes"}
          tone="green"
        />

        {/* complaints */}
        {dots.map((d) => (
          <g key={d.id}>
            {d.progress !== null && (
              <circle
                cx={d.p.x}
                cy={d.p.y}
                r={8}
                fill="none"
                stroke={d.color}
                strokeOpacity={0.35}
                strokeWidth={2}
                strokeDasharray={`${2 * Math.PI * 8 * (1 - d.progress)} 999`}
                transform={`rotate(-90 ${d.p.x} ${d.p.y})`}
              />
            )}
            <circle cx={d.p.x} cy={d.p.y} r={4.5} fill={d.color} />
          </g>
        ))}

        <Alerts alerts={s.alerts} now={now} />
      </svg>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-6 text-sm">
          <Stat label="Complaints in" value={s.stats.total} />
          <Stat label="Solved" value={s.stats.solved} tone="green" />
          <Stat label="Moved up" value={s.stats.escalated} tone="amber" />
        </div>
        <div className="flex gap-2">
          <DemoButton
            onClick={() => {
              setPlaying(true);
              spawn(now);
            }}
          >
            <Plus className="h-4 w-4" /> Send a complaint
          </DemoButton>
          <DemoButton onClick={() => setPlaying((p) => !p)} ghost>
            {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            {playing ? "Pause" : "Play"}
          </DemoButton>
        </div>
      </div>
      <p className="mt-3 text-xs text-zinc-500">
        Demo speed: 1 second here ≈ 2–3 days in real life. The ring around a dot shows how much time is left before it
        moves up. The real system has handled 29,000+ complaints.
      </p>
    </div>
  );
}

/* ========================= 2) Payment / RabbitMQ ========================= */

type Payment = {
  id: number;
  stage: "toPayment" | "toQueue" | "queued" | "toErp";
  move?: Move;
};

function paymentLayout(vertical: boolean) {
  if (!vertical) {
    return {
      w: 760,
      h: 250,
      students: { x: 75, y: 125 },
      payment: { x: 245, y: 125 },
      queue: { x: 450, y: 125, w: 180, h: 104 },
      erp: { x: 665, y: 125 },
    };
  }
  return {
    w: 360,
    h: 560,
    students: { x: 180, y: 45 },
    payment: { x: 180, y: 160 },
    queue: { x: 180, y: 310, w: 230, h: 120 },
    erp: { x: 180, y: 480 },
  };
}

function PaymentDemo({ vertical, visible }: { vertical: boolean; visible: boolean }) {
  const L = paymentLayout(vertical);
  const [playing, setPlaying] = useState(true);
  const [erpDown, setErpDown] = useState(false);
  const erpDownRef = useRef(false);
  const lastUserAction = useRef(-100_000);
  const sim = useRef({
    items: [] as Payment[],
    queue: [] as Payment[],
    alerts: [] as Alert[],
    nextId: 1,
    lastSpawn: -10_000,
    lastDrain: 0,
    autoDownAt: 9000,
    autoUpAt: 0,
    stats: { received: 0, delivered: 0 },
  });

  const setDown = useCallback(
    (down: boolean, now: number) => {
      erpDownRef.current = down;
      setErpDown(down);
      const s = sim.current;
      s.alerts.push({
        id: s.nextId++,
        text: down ? "ERP server is down" : "ERP is back – sending queue",
        p: { x: L.erp.x, y: L.erp.y - 44 },
        t0: now,
      });
    },
    [L]
  );

  const spawn = useCallback(
    (now: number) => {
      const s = sim.current;
      s.items.push({
        id: s.nextId++,
        stage: "toPayment",
        move: { from: L.students, to: L.payment, start: now, dur: 700 },
      });
    },
    [L]
  );

  const tick = useCallback(
    (now: number) => {
      const s = sim.current;
      if (now - s.lastSpawn > 650) {
        spawn(now);
        s.lastSpawn = now;
      }

      // Auto demo: if the visitor is not clicking, take ERP down for a while every ~15s.
      const idle = now - lastUserAction.current > 15000;
      if (idle && !erpDownRef.current && now >= s.autoDownAt) {
        setDown(true, now);
        s.autoUpAt = now + 4500;
      } else if (idle && erpDownRef.current && s.autoUpAt && now >= s.autoUpAt) {
        setDown(false, now);
        s.autoUpAt = 0;
        s.autoDownAt = now + 11000;
      }

      const keep: Payment[] = [];
      for (const p of s.items) {
        const arrived = p.move && now >= p.move.start + p.move.dur;
        if (p.stage === "toPayment" && arrived) {
          s.stats.received++;
          p.stage = "toQueue";
          p.move = { from: L.payment, to: { x: L.queue.x, y: L.queue.y }, start: now, dur: 600 };
        } else if (p.stage === "toQueue" && arrived) {
          p.stage = "queued";
          p.move = undefined;
          s.queue.push(p);
          continue;
        } else if (p.stage === "toErp" && arrived) {
          s.stats.delivered++;
          continue;
        }
        keep.push(p);
      }

      // Drain the queue when ERP is up (faster when there is a backlog).
      const gap = s.queue.length > 6 ? 140 : 380;
      if (!erpDownRef.current && s.queue.length > 0 && now - s.lastDrain > gap) {
        const p = s.queue.shift()!;
        p.stage = "toErp";
        p.move = { from: { x: L.queue.x + L.queue.w / 2 - 14, y: L.queue.y }, to: L.erp, start: now, dur: 600 };
        keep.push(p);
        s.lastDrain = now;
      }

      s.items = keep;
      s.alerts = s.alerts.filter((a) => now - a.t0 < 1600);
    },
    [L, spawn, setDown]
  );

  const now = useSimClock(playing, visible, tick).current;
  const s = sim.current;

  // queue grid inside the RabbitMQ box
  const cols = Math.floor((L.queue.w - 24) / 14);
  const qLeft = L.queue.x - L.queue.w / 2 + 18;
  const qTop = L.queue.y - L.queue.h / 2 + 34;
  const maxShown = cols * Math.floor((L.queue.h - 44) / 14);

  return (
    <div>
      <svg viewBox={`0 0 ${L.w} ${L.h}`} className="w-full" role="img" aria-label="Animation of payments waiting safely in a RabbitMQ queue while the ERP server is down">
        <Line a={L.students} b={L.payment} />
        <Line a={L.payment} b={{ x: L.queue.x, y: L.queue.y }} />
        <Line a={{ x: L.queue.x, y: L.queue.y }} b={L.erp} />

        <Box p={L.students} w={110} h={44} label="Students" sub="pay fees online" tone="muted" />
        <Box p={L.payment} w={120} h={44} label="Payment service" sub="payment saved ✔" tone="dark" />

        {/* RabbitMQ box */}
        <g>
          <rect
            x={L.queue.x - L.queue.w / 2}
            y={L.queue.y - L.queue.h / 2}
            width={L.queue.w}
            height={L.queue.h}
            rx={12}
            fill={erpDown ? "#fffbeb" : "#ffffff"}
            stroke={erpDown ? "#fcd34d" : "#d4d4d8"}
            style={{ transition: "fill .3s, stroke .3s" }}
          />
          <text x={L.queue.x} y={L.queue.y - L.queue.h / 2 + 18} textAnchor="middle" fontSize={12.5} fontWeight={600} fill="#18181b">
            RabbitMQ queue
          </text>
          {s.queue.slice(0, maxShown).map((p, i) => (
            <rect
              key={p.id}
              x={qLeft + (i % cols) * 14}
              y={qTop + Math.floor(i / cols) * 14}
              width={10}
              height={10}
              rx={2.5}
              fill={erpDown ? "#f59e0b" : "#2563eb"}
            />
          ))}
          <text x={L.queue.x} y={L.queue.y + L.queue.h / 2 - 9} textAnchor="middle" fontSize={10} fill="#71717a">
            {s.queue.length === 0 ? "empty" : `${s.queue.length} waiting safely`}
          </text>
        </g>

        <Box
          p={L.erp}
          w={120}
          h={44}
          label={erpDown ? "ERP server ✕" : "ERP server"}
          sub={erpDown ? "down" : "receipts + records"}
          tone={erpDown ? "red" : "green"}
        />

        {s.items.map((p) => {
          if (!p.move) return null;
          const pos = movePos(p.move, now);
          return <circle key={p.id} cx={pos.x} cy={pos.y} r={4.5} fill="#2563eb" />;
        })}

        <Alerts alerts={s.alerts} now={now} />
      </svg>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-6 text-sm">
          <Stat label="Payments" value={s.stats.received} />
          <Stat label="Reached ERP" value={s.stats.delivered} tone="green" />
          <Stat label="Waiting" value={s.queue.length} tone="amber" />
          <Stat label="Lost" value={0} tone="green" />
        </div>
        <div className="flex gap-2">
          <DemoButton
            onClick={() => {
              lastUserAction.current = now;
              setPlaying(true);
              setDown(!erpDownRef.current, now);
            }}
          >
            {erpDown ? <RotateCcw className="h-4 w-4" /> : <Zap className="h-4 w-4" />}
            {erpDown ? "Bring ERP back" : "Make ERP go down"}
          </DemoButton>
          <DemoButton onClick={() => setPlaying((p) => !p)} ghost>
            {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            {playing ? "Pause" : "Play"}
          </DemoButton>
        </div>
      </div>
      <p className="mt-3 text-xs text-zinc-500">
        Try it: make the ERP server go down. Payments still work and wait in the queue. When ERP comes back, the queue
        empties and no payment is lost. This is how I built Instafeez for 40,000+ students.
      </p>
    </div>
  );
}

/* ------------------------------ small UI ------------------------------ */

function Stat({ label, value, tone }: { label: string; value: number; tone?: "green" | "amber" }) {
  const color = tone === "green" ? "text-green-700" : tone === "amber" ? "text-amber-600" : "text-zinc-900";
  return (
    <div>
      <p className={`text-xl font-bold tabular-nums ${color}`}>{value}</p>
      <p className="text-xs text-zinc-500">{label}</p>
    </div>
  );
}

function DemoButton({
  children,
  onClick,
  ghost,
}: {
  children: React.ReactNode;
  onClick: () => void;
  ghost?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
        ghost ? "border border-zinc-300 text-zinc-700 hover:bg-zinc-50" : "bg-zinc-900 text-white hover:bg-zinc-700"
      }`}
    >
      {children}
    </button>
  );
}

/* ------------------------------ the section ------------------------------ */

export default function SystemsDemo() {
  const [tab, setTab] = useState<"morth" | "payment">("morth");
  const [vertical, setVertical] = useState(false);
  const [visible, setVisible] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setVertical(e.contentRect.width < 560));
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    return () => {
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  const tabs = [
    { id: "morth" as const, label: "MoRTH complaint flow", short: "MoRTH flow" },
    { id: "payment" as const, label: "Payment that is never lost", short: "Payment flow" },
  ];

  return (
    <div ref={box} className="rounded-2xl border border-zinc-200 p-4 sm:p-6">
      <div className="mb-5 inline-flex rounded-lg bg-zinc-100 p-1" role="tablist">
        {tabs.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id)}
            className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
              tab === t.id ? "bg-white text-zinc-900 shadow-sm" : "text-zinc-600 hover:text-zinc-900"
            }`}
          >
            <span className="hidden sm:inline">{t.label}</span>
            <span className="sm:hidden">{t.short}</span>
          </button>
        ))}
      </div>

      {tab === "morth" ? (
        <MorthDemo key={`m-${vertical}`} vertical={vertical} visible={visible} />
      ) : (
        <PaymentDemo key={`p-${vertical}`} vertical={vertical} visible={visible} />
      )}
    </div>
  );
}
