import { splatPath } from "./splat";

// One Inklings talent path (docs/01 §6, brief "Inklings"): learned talents are solid ink joined by
// ink lines; unlearned ones are faint graphite outlines joined by pencil lines. Built only from the
// canvas splat, rotated and scaled; it is a diagram, not artwork (D-10).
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

export function InklingsPath({ label }: { label: string }) {
  return (
    <svg
      viewBox="0 30 600 400"
      role="img"
      aria-label={label}
      className="inklings h-auto w-full"
    >
      {edges.map(([from, to]) => {
        const ink = nodes[from].learned && nodes[to].learned;
        return (
          <path
            key={`${from}-${to}`}
            d={curve(nodes[from], nodes[to])}
            fill="none"
            pathLength={1}
            className={
              ink
                ? `inkling-line text-ink ${lineDelay[to]}`
                : "text-graphite-300 [stroke-dasharray:4_5]"
            }
            stroke="currentColor"
            strokeWidth={ink ? 4 : 1.5}
            strokeLinecap="round"
          />
        );
      })}
      {nodes.map((n, i) => (
        // Position on the <g>; the animated path inside scales around its own centre.
        <g
          key={i}
          transform={`translate(${n.x - n.s / 2} ${n.y - n.s / 2}) scale(${n.s / 100}) rotate(${n.r} 50 50)`}
        >
          <path
            d={splatPath}
            className={
              n.learned
                ? `inkling-node text-ink ${nodeDelay[i]}`
                : "text-graphite-300"
            }
            fill={n.learned ? "currentColor" : "var(--color-paper)"}
            stroke={n.learned ? undefined : "currentColor"}
            strokeWidth={n.learned ? undefined : 150 / n.s} // ≈1.5px at full size
          />
        </g>
      ))}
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
    </svg>
  );
}
