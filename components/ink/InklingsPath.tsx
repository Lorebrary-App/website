"use client";

import { useState, type KeyboardEvent } from "react";
import { splatPath } from "./splat";

// One Inklings talent path (docs/01 §6, brief "Inklings"): learned talents are solid ink joined by
// ink lines; unlearned ones are faint graphite outlines joined by pencil lines. Built only from the
// canvas splat, rotated and scaled. Playable (D-21): a faint talent whose parent is inked can be
// inked in by click, tap, Enter or Space, like learning a talent in the app.
type Node = { x: number; y: number; s: number; r: number; learned: boolean };

const nodes: Node[] = [
  { x: 300, y: 372, s: 86, r: 0, learned: true }, // 0 root
  { x: 300, y: 262, s: 68, r: 40, learned: true }, // 1
  { x: 184, y: 186, s: 64, r: 110, learned: true }, // 2
  { x: 420, y: 186, s: 62, r: 200, learned: false }, // 3
  { x: 128, y: 82, s: 58, r: 250, learned: true }, // 4
  { x: 244, y: 74, s: 52, r: 300, learned: false }, // 5
  { x: 380, y: 78, s: 52, r: 160, learned: false }, // 6
  { x: 494, y: 96, s: 48, r: 70, learned: false }, // 7
];

// [from, to]; ink when both ends are learned.
const edges: [number, number][] = [
  [0, 1],
  [1, 2],
  [1, 3],
  [2, 4],
  [2, 5],
  [3, 6],
  [3, 7],
];

// Order the learned path inks in on load: node, then the line to the next. Classes, not style
// attributes: the CSP (public/_headers) has style-src 'self', which blocks inline styles.
const nodeDelay: Record<number, string> = {
  0: "",
  1: "[animation-delay:350ms]",
  2: "[animation-delay:700ms]",
  4: "[animation-delay:1050ms]",
};
const lineDelay: Record<number, string> = {
  1: "[animation-delay:150ms]",
  2: "[animation-delay:500ms]",
  4: "[animation-delay:850ms]",
};
const speckDelay = [
  "[animation-delay:1300ms]",
  "[animation-delay:1420ms]",
  "[animation-delay:1540ms]",
];

function curve(a: Node, b: Node) {
  const mx = (a.x + b.x) / 2 + (b.x > a.x ? -14 : b.x < a.x ? 14 : 10);
  const my = (a.y + b.y) / 2;
  return `M${a.x} ${a.y}Q${mx} ${my} ${b.x} ${b.y}`;
}

// Each talent's parent (the edge leading to it).
const parent = new Map(edges.map(([from, to]) => [to, from]));
const initial = new Set(nodes.flatMap((n, i) => (n.learned ? [i] : [])));

// Specks spattered around a talent when it is inked in, as offsets from its centre.
const burst = [
  { dx: 0.62, dy: -0.38, r: 4 },
  { dx: -0.58, dy: -0.5, r: 3 },
  { dx: 0.2, dy: 0.7, r: 2.6 },
];

export function InklingsPath({
  label,
  hint,
  resetLabel,
}: {
  label: string;
  hint: string;
  resetLabel: string;
}) {
  const [learned, setLearned] = useState(initial);
  const [fresh, setFresh] = useState<number | null>(null);
  const learn = (i: number) => {
    setLearned((prev) => new Set(prev).add(i));
    setFresh(i);
  };
  const reset = () => {
    setLearned(initial);
    setFresh(null);
  };
  const available = (i: number) =>
    !learned.has(i) && learned.has(parent.get(i) ?? -1);

  return (
    <div>
      <svg
        viewBox="0 30 600 400"
        role="group"
        aria-label={label}
        data-reveal="inklings"
        className="inklings h-auto w-full"
      >
        {edges.map(([from, to]) => {
          const ink = learned.has(from) && learned.has(to);
          return (
            <path
              key={`${from}-${to}`}
              d={curve(nodes[from], nodes[to])}
              fill="none"
              pathLength={1}
              className={
                ink
                  ? `inkling-line text-ink ${initial.has(to) ? lineDelay[to] : ""}`
                  : "text-rule-2 [stroke-dasharray:4_5]"
              }
              stroke="currentColor"
              strokeWidth={ink ? 4 : 1.5}
              strokeLinecap="round"
            />
          );
        })}
        {nodes.map((n, i) => {
          const isLearned = learned.has(i);
          const canLearn = available(i);
          return (
            // Position on the <g>; the animated path inside scales around its own centre.
            <g
              key={i}
              transform={`translate(${n.x - n.s / 2} ${n.y - n.s / 2}) scale(${n.s / 100}) rotate(${n.r} 50 50)`}
              {...(canLearn && {
                role: "button",
                tabIndex: 0,
                "aria-label": `Faint talent ${i + 1} of ${nodes.length}: ink it in`,
                className: "inkling-hit",
                onClick: () => learn(i),
                onKeyDown: (e: KeyboardEvent) => {
                  if (e.key !== "Enter" && e.key !== " ") return;
                  e.preventDefault();
                  learn(i);
                },
              })}
            >
              {/* Invisible hit area, about 1.5× the splat, so a faint talent is a 44px target on phones. */}
              {canLearn && <circle cx="50" cy="50" r="75" fill="transparent" />}
              <path
                d={splatPath}
                className={
                  isLearned
                    ? `inkling-node text-ink ${initial.has(i) ? nodeDelay[i] : "inkling-pop"}`
                    : canLearn
                      ? "text-ink-3"
                      : "text-rule-2"
                }
                fill={isLearned ? "currentColor" : "var(--color-paper)"}
                stroke={isLearned ? undefined : "currentColor"}
                strokeWidth={
                  isLearned ? undefined : (canLearn ? 220 : 150) / n.s
                }
              />
            </g>
          );
        })}
        {/* Ink trail: specks leading from the last learned talent towards the next one. */}
        {[
          { x: 168, y: 80, r: 4.6 },
          { x: 192, y: 77, r: 3.4 },
          { x: 212, y: 76, r: 2.4 },
        ].map((d, i) => (
          <circle
            key={i}
            cx={d.x}
            cy={d.y}
            r={d.r}
            className={`inkling-node text-ink ${speckDelay[i]}`}
            fill="currentColor"
          />
        ))}
        {/* Splash around the talent just inked in. */}
        {fresh !== null &&
          burst.map((b, i) => (
            <circle
              key={`${fresh}-${i}`}
              cx={nodes[fresh].x + b.dx * nodes[fresh].s}
              cy={nodes[fresh].y + b.dy * nodes[fresh].s}
              r={b.r}
              className={`inkling-node text-ink ${["[animation-delay:120ms]", "[animation-delay:200ms]", "[animation-delay:280ms]"][i]}`}
              fill="currentColor"
            />
          ))}
      </svg>
      <div className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-center text-small text-ink-3">
        <p className="italic">{hint}</p>
        {learned.size > initial.size && (
          <button type="button" onClick={reset} className="min-h-11 link">
            {resetLabel}
          </button>
        )}
      </div>
      <p className="sr-only" aria-live="polite">
        {fresh !== null &&
          `Talent inked. ${learned.size} of ${nodes.length} talents learned.`}
      </p>
    </div>
  );
}
