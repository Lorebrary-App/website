// Temporary until task 3.1 (Home).
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Lorebrary — Every word you read builds a world",
  description:
    "A reading app for iPhone, in development. Your reading grows a hand-drawn library-city. Join the waitlist.",
  path: "/",
});

export default function Home() {
  return (
    <main className="px-6 py-24">
      <h1 className="text-display">Lorebrary</h1>
    </main>
  );
}
