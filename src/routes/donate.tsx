import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, HandHeart, Heart } from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { humanStories } from "@/lib/donation";
import { useT } from "@/lib/i18n";

export const Route = createFileRoute("/donate")({
  head: () => ({
    meta: [
      { title: "Donate | Brandon Forever 22 Legacy" },
      { name: "description", content: "Support Brandon Forever 22 Legacy. Choose a human story and donate directly to that person." },
      { property: "og:title", content: "Donate | Brandon Forever 22 Legacy" },
      { property: "og:description", content: "Choose a human story and donate directly to the person you want to help." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: DonatePage,
});

// Previous layout (mission cards, Paysera button, bank transfer details) was removed on request.
function DonatePage() {
  const { lang, t } = useT();
  const albanian = lang === "sq";
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main className="mx-auto max-w-5xl px-5 pb-20 pt-24 sm:px-8 sm:pt-28">
        <div className="flex items-center gap-2 text-sm font-medium text-destructive">
          <Heart className="h-4 w-4" aria-hidden="true" />
          <span>Brandon Forever 22 Legacy</span>
        </div>
        <h1 className="mt-5 font-serif text-4xl font-semibold sm:text-5xl">{albanian ? "Histori njerëzore" : "Human stories"}</h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">{albanian ? "Fushatat tona aktive." : "Our active campaigns."}</p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {humanStories.map((story) => (
            <Link key={story.id} to="/donate/$person" params={{ person: story.id }} className="group flex items-center justify-between gap-4 rounded-md border border-border bg-card px-6 py-6 transition-colors hover:border-destructive">
              <span className="flex items-center gap-3">
                <HandHeart className="h-6 w-6 shrink-0 text-primary" aria-hidden="true" />
                <span className="font-serif text-xl font-semibold">{story.name}</span>
              </span>
              <ArrowRight className="h-5 w-5 text-destructive" aria-hidden="true" />
            </Link>
          ))}
        </div>
        <section className="mt-14 border-t border-border pt-12">
          <blockquote className="mx-auto max-w-2xl border-l-2 border-gold pl-5 font-serif text-xl italic leading-snug text-navy sm:text-2xl">
            "{t("about.quote")}"
          </blockquote>
          <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            {t("about.misioni.text")}
          </p>
          <p className="mt-7 font-serif text-lg font-semibold text-destructive sm:text-xl">
            {t("donate.tagline")}
          </p>
        </section>
        <p className="mt-10 font-handwriting text-3xl text-gold-deep">{t("donate.thanks")}</p>
      </main>
      <SiteFooter />
    </div>
  );
}
