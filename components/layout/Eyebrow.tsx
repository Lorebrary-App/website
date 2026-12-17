import { InkSplat } from "@/components/ink/InkSplat";

/** Section eyebrow with its small ink splat marker (design system §6). */
export function Eyebrow({ children }: { children: string }) {
  return (
    <p className="flex items-center gap-3 font-caps text-eyebrow text-ink-3">
      <InkSplat size={22} reveal />
      {children}
    </p>
  );
}
