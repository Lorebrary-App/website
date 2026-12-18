// Home copy (docs/pages/home.md). Facts only from docs/00-product-brief.md "Core concepts (safe to say)",
// "Who it's for" and the founder story. No prices, dates, economy numbers or the banned words in AGENTS.md.
// Art and screenshots come from the app (D-18): public/art, public/screens.

export const hero = {
  eyebrow: "A reading app for iPhone and Android · In development",
  lead: "Lorebrary turns your reading into a hand-drawn library-city. Every genre grows its own building, and every book you finish leaves its mark.",
  secondary: "See how it works",
  // The book that grows a city: the owner's AI proof-of-concept art (D-24, docs/07), with the app's
  // World screen standing in front of it.
  art: {
    src: "/art/poc/world-from-a-book.webp",
    alt: "An open book with a hand-drawn library-city rising from its pages",
  },
  shot: "world" as const,
};

/** App screenshots (public/screens/<id>.webp, 540×1175, iPhone simulator, 2026-12-17). */
export const screens = {
  world: {
    caption: "The World",
    note: "Every genre is a building in your library-city.",
    alt: "The World map in Lorebrary: hand-drawn genre buildings around the Grand Library, joined by dotted paths.",
  },
  building: {
    caption: "A genre building",
    note: "Each building rises through five stages as you read its genre.",
    alt: "A genre building at its first stage, with the five stages it can grow through shown below it.",
  },
  inklings: {
    caption: "Inklings",
    note: "Spend a genre’s K to learn talents on its Inklings path.",
    alt: "An Inklings path: talents drawn as ink splats, each with its K cost.",
  },
  "grand-library": {
    caption: "The Grand Library",
    note: "Your personal library grows as you finish books.",
    alt: "The Grand Library: an engraved reading room above the books read and reading time.",
  },
  reader: {
    caption: "The reader",
    note: "Read your own EPUB and PDF books in the built-in reader.",
    alt: "The built-in reader showing a page of a public-domain novel.",
  },
  welcome: {
    caption: "Welcome",
    note: "Every word you read builds a world.",
    alt: "Lorebrary’s opening screen: the open-book crest, the name and the tagline.",
  },
} as const;

export type ScreenId = keyof typeof screens;

export const inside = {
  eyebrow: "Inside the app",
  title: "Engraved, inked and yours to grow.",
  lead: "Real screens from the app in development.",
  shots: ["world", "building", "inklings", "grand-library", "reader"] as const,
  // Page-turn controls (components/motion/PageBook.tsx).
  prev: "Previous screen",
  next: "Next screen",
};

export const why = {
  eyebrow: "Why Lorebrary",
  title: "Games made progress visible. Reading can do it too.",
  paragraphs: [
    "For two years our founder barely read. Video games took the evenings instead, and not by accident: games are very good at one thing books aren’t. They make progress visible, and they make it feel rewarding.",
    "Lorebrary borrows the satisfaction of video-game talent trees and gives it to reading.",
  ],
  pull: "Every word you read becomes something you can watch grow.",
};

export const features = {
  eyebrow: "What you get",
  title: "A world that grows with every book.",
  items: [
    {
      icon: "books",
      title: "Your books",
      text: "Import your own EPUB and PDF books and read them in Lorebrary’s built-in reader.",
    },
    {
      icon: "knowledge",
      title: "Knowledge",
      text: "Reading earns Knowledge, or K. Each genre keeps its own: Horror reading grows Horror K.",
    },
    {
      icon: "building",
      title: "16 genre buildings",
      text: "Every genre is a building in your library-city, rising through five architectural stages as you read it.",
    },
    {
      icon: "inklings",
      title: "Inklings",
      text: "Each genre has its own talent path, drawn in ink. Spend that genre’s K to learn talents, including mechanics no other genre has.",
    },
    {
      icon: "choice",
      title: "Permanent choices",
      text: "Some talents are this or that. Pick one side, and choose carefully.",
    },
    {
      icon: "crest",
      title: "The Grand Library",
      text: "Your personal library grows as you finish books and keeps your reading statistics.",
    },
    {
      icon: "time",
      title: "Rested Reading",
      text: "Take a break and your next session earns bonus K. Time away is rewarded, not punished.",
    },
    {
      icon: "title",
      title: "Reader titles",
      text: "Your profile earns a title from how and what you read, like “Night owl ghost hunter”.",
    },
  ],
};

/** Grand Library section: the app's ten engravings (public/art/library/level-<n>.webp, 960×639). Brief facts only. */
export const library = {
  eyebrow: "The Grand Library",
  title: "Finish books. Watch your library grow.",
  lead: "Your Grand Library keeps your reading statistics and grows as you finish books, from a single writing desk to a hall of shelves.",
  // Shown when the scene can't play (no JS, reduced motion): three steps with captions.
  steps: [
    { level: 1, caption: "A writing desk under a tall window" },
    { level: 5, caption: "Shelves climb the walls" },
    { level: 10, caption: "A great hall of books" },
  ],
  description:
    "Ten pencil drawings of the Grand Library: a single desk and two bookcases grow into a vaulted hall lined with galleries of books.",
};

export const howItWorks = {
  eyebrow: "How it works",
  title: "From first page to Masterwork.",
  diagramLabel:
    "Diagram of an Inklings talent path: learned talents drawn in ink, the rest still faint.",
  hint: "Tap a faint talent next to an inked one to ink it in.",
  reset: "Start over",
  steps: [
    {
      title: "Bring your books",
      text: "Import the EPUB and PDF books you already own.",
    },
    {
      title: "Read and earn K",
      text: "Every word you read earns Knowledge in that book’s genre.",
    },
    {
      title: "Watch it rise",
      text: "The genre’s building grows, stage by stage, from Idea to Masterwork.",
    },
    {
      title: "Learn talents",
      text: "Spend K on that genre’s Inklings path to learn new talents.",
    },
  ],
};

// Genre names as in the app; ink classes from the app's genre inks (docs/01); icon =
// public/art/genres/<slug>.webp, one of that genre's talent icons.
export const genres = {
  eyebrow: "Genres",
  title: "Sixteen genres, sixteen buildings.",
  lead: "Each genre is its own building in your library-city. Read it, and watch it grow through five stages.",
  list: [
    { name: "Horror", ink: "text-ink-horror", slug: "horror" },
    { name: "History", ink: "text-ink-history", slug: "history" },
    { name: "Fantasy", ink: "text-ink-fantasy", slug: "fantasy" },
    { name: "Mythology", ink: "text-ink-mythology", slug: "mythology" },
    {
      name: "Science Fiction",
      ink: "text-ink-science-fiction",
      slug: "science-fiction",
    },
    { name: "Mystery", ink: "text-ink-mystery", slug: "mystery" },
    { name: "Romance", ink: "text-ink-romance", slug: "romance" },
    {
      name: "Thriller & Suspense",
      ink: "text-ink-thriller-suspense",
      slug: "thriller-suspense",
    },
    {
      name: "Literary & General Fiction",
      ink: "text-ink-literary-general-fiction",
      slug: "literary-general-fiction",
    },
    {
      name: "Biography & Memoir",
      ink: "text-ink-biography-memoir",
      slug: "biography-memoir",
    },
    {
      name: "Self-Help & Personal Development",
      ink: "text-ink-self-help",
      slug: "self-help",
    },
    {
      name: "Science & Nature",
      ink: "text-ink-science-nature",
      slug: "science-nature",
    },
    { name: "Philosophy", ink: "text-ink-philosophy", slug: "philosophy" },
    {
      name: "Religion & Spirituality",
      ink: "text-ink-religion-spirituality",
      slug: "religion-spirituality",
    },
    {
      name: "Business & Economics",
      ink: "text-ink-business-economics",
      slug: "business-economics",
    },
    { name: "True Crime", ink: "text-ink-true-crime", slug: "true-crime" },
  ],
  stagesLabel: "Every building grows through five stages",
  stagesAlt: "The Horror building at stage",
  stages: ["Idea", "Structure", "Established", "Institution", "Masterwork"],
};

export const audience = {
  eyebrow: "Who it’s for",
  title: "For anyone who wants their reading to show.",
  // Genre inks only as accents (docs/01): one muted ink per group.
  groups: [
    {
      ink: "text-ink-romance",
      title: "Readers coming back",
      text: "You used to read a lot and want the habit back.",
    },
    {
      ink: "text-ink-fantasy",
      title: "Gamers",
      text: "You love progression, collecting and building. Here, the progress comes from books.",
    },
    {
      ink: "text-ink-science-nature",
      title: "Readers who already read",
      text: "You read plenty and want your reading to show. Now it builds something.",
    },
  ],
};

export const faq = {
  eyebrow: "FAQ",
  title: "Questions, answered.",
  items: [
    {
      q: "Which devices will Lorebrary run on?",
      a: "Lorebrary is an app for iPhone and Android. It’s in development and not out yet.",
    },
    {
      q: "Can I read my own books?",
      a: "Yes. Import your own EPUB and PDF books and read them in the built-in reader.",
    },
    {
      q: "What happens to my books?",
      a: "Your books stay yours. Lorebrary uses book metadata such as title, author and genre. It never uploads your book text or covers to build its catalogue.",
    },
    {
      q: "What if I take a break?",
      a: "Breaks are rewarded. With Rested Reading, your next session after a break earns bonus K.",
    },
    {
      q: "When does Lorebrary open?",
      a: "It’s still being built. Join the waitlist and we’ll write when it opens.",
    },
    {
      q: "How can I get in touch?",
      a: "Write to us on the contact page. We read everything, and we write back.",
      link: { href: "/contact", label: "Go to the contact page" },
    },
  ],
};

export const closing = {
  eyebrow: "Waitlist",
  title: "Be there when the first building rises.",
  text: "Join the waitlist and we’ll write when Lorebrary opens.",
};
