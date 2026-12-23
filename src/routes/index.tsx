import { createFileRoute } from "@tanstack/react-router";

import logo from "@/assets/thelaalten-logo.png";
import { NepalClock } from "@/components/NepalClock";
import { NepalFlag } from "@/components/NepalFlag";

const TITLE = "TheLaalten.com — Website Under Construction";
const DESCRIPTION =
  "TheLaalten.com is a news broadcasting platform. Our website is under construction and will be live soon.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const ABOUT = [
  "TheLaalten.com is a platform dedicated to celebrating culture, artistic expression, and meaningful storytelling.",
  "We bring you the latest news, insightful analysis, and stories that inspire and connect.",
  "From tradition and innovation to art, technology, and lifestyle, we explore what shapes our world.",
];


function Index() {
  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      <header className="border-b-4 border-primary bg-strip text-strip-foreground">
        <div className="mx-auto grid h-16 w-full max-w-6xl grid-cols-[auto_minmax(0,1fr)] items-center gap-3 px-4 py-0 sm:h-28 sm:px-8">
          <img
            src={logo}
            alt="TheLaalten — Beyond the Headlines"
            width={1774}
            height={887}
            fetchPriority="high"
            className="h-24 w-auto self-start sm:h-40"
          />
          <div className="flex min-w-0 items-center justify-end gap-6 sm:gap-10">
            <NepalClock />
            <NepalFlag className="h-7 w-auto shrink-0 sm:h-10" />
          </div>
        </div>
      </header>

      <main className="page-glow flex flex-1 flex-col">
        <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-start px-4 pb-8 pt-2 text-center sm:px-8 sm:pb-10 sm:pt-4">
          <p className="rise-in inline-flex items-center gap-3 rounded-full bg-primary px-5 py-2 text-xs font-bold uppercase tracking-[0.2em] text-primary-foreground shadow-glow sm:text-sm">
            <span className="live-dot size-2 rounded-full bg-primary-foreground" aria-hidden="true" />
            Website under construction
          </p>

          <div className="rise-in mt-4 h-1 w-24 rounded-full bg-primary [animation-delay:160ms]" aria-hidden="true" />

          <div className="rise-in mt-4 w-full space-y-4 rounded-2xl border border-border bg-card/70 px-5 py-7 text-lg leading-relaxed text-pretty text-muted-foreground shadow-soft [animation-delay:240ms] sm:px-10 sm:py-10 sm:text-xl lg:text-2xl lg:leading-relaxed">
            {ABOUT.map((line) => (
              <p key={line}>{line}</p>
            ))}
            <p className="font-semibold text-foreground">
              Our website is currently under construction. Thank you for your patience — please visit us again soon.
            </p>
          </div>

          <div
            className="rise-in mt-8 h-2 w-full overflow-hidden rounded-full bg-secondary [animation-delay:320ms]"
            aria-hidden="true"
          >
            <div className="progress-stripes h-full w-full rounded-full" />
          </div>
        </div>
      </main>
    </div>
  );
}
