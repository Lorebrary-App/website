import { Art } from "@/components/ink/Art";
import { InkSplat } from "@/components/ink/InkSplat";

// Three app ink specks (public/art/ink) spattered around the splat; they pop in after it (docs/01 §8).
const specks = [
  {
    src: "speck-2",
    w: 46,
    h: 48,
    cls: "-top-2 -right-3 w-2.5 [transition-delay:220ms]",
  },
  {
    src: "speck-1",
    w: 48,
    h: 27,
    cls: "-bottom-1.5 -left-3 w-3 rotate-12 [transition-delay:320ms]",
  },
  {
    src: "speck-5",
    w: 48,
    h: 43,
    cls: "top-0 -left-2.5 w-1.5 [transition-delay:400ms]",
  },
];

/** Section eyebrow with its small ink splat marker and specks (design system §6). */
export function Eyebrow({
  children,
  className = "",
}: {
  children: string;
  className?: string;
}) {
  return (
    <p
      className={`flex items-center gap-3 font-caps text-eyebrow text-ink-3 ${className}`}
    >
      <span className="relative shrink-0">
        <InkSplat size={22} reveal />
        {specks.map((s) => (
          <Art
            key={s.src}
            src={`/art/ink/${s.src}.webp`}
            width={s.w}
            height={s.h}
            alt=""
            data-reveal="ink"
            className={`pointer-events-none absolute h-auto ${s.cls}`}
          />
        ))}
      </span>
      {children}
    </p>
  );
}
