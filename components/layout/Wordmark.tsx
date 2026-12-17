import Link from "next/link";
import { Art } from "@/components/ink/Art";

/** App crest + "Lore**brary**" wordmark linking home (pages/home.md). */
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      className={`inline-flex min-h-11 items-center gap-2 font-display text-[1.75rem] leading-none tracking-display text-ink no-underline ${className}`}
    >
      <Art
        src="/art/crest-96.webp"
        width={96}
        height={95}
        alt=""
        loading="eager"
        className="size-9"
      />
      <span>
        Lore<span className="text-ink-3">brary</span>
      </span>
    </Link>
  );
}
