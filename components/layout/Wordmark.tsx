import Link from "next/link";

/** "Lore**brary**" wordmark linking home (pages/home.md). */
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      className={`inline-flex min-h-11 items-center font-display text-[1.75rem] leading-none tracking-[-0.03em] text-graphite-900 no-underline ${className}`}
    >
      Lore<span className="text-graphite-500">brary</span>
    </Link>
  );
}
