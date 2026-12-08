import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Gift, HandHeart, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { humanStories } from "@/lib/donation";
import { useT } from "@/lib/i18n";

export const Route = createFileRoute("/donate_/$person")({
  loader: ({ params }) => {
    const story = humanStories.find((s) => s.id === params.person);
    if (!story) throw notFound();
    return { story };
  },
  head: ({ loaderData }) => {
    const name = loaderData?.story.name;
    const title = name ? `Donate to help ${name} | Brandon Forever 22 Legacy` : "Unavailable | Brandon Forever 22 Legacy";
    const description = name ? `Donate directly to help ${name} through Brandon Forever 22 Legacy.` : "This donation page is not available.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary" },
        ...(name ? [] : [{ name: "robots", content: "noindex" }]),
      ],
    };
  },
  notFoundComponent: () => (
    <div className="mx-auto max-w-xl px-5 py-32 text-center">
      <h1 className="font-serif text-3xl font-semibold">Not found</h1>
      <Link to="/donate" className="mt-6 inline-block text-destructive underline">Back to donations</Link>
    </div>
  ),
  component: PersonPage,
});

function PersonPage() {
  const { story } = Route.useLoaderData();
  const { lang, t } = useT();
  const albanian = lang === "sq";
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-5 pb-20 pt-24 sm:px-8 sm:pt-28">
        <Link to="/donate" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />{albanian ? "Të gjitha historitë" : "All stories"}
        </Link>
        <div className="mt-6 flex items-center gap-2 text-sm font-medium text-destructive">
          <Heart className="h-4 w-4" aria-hidden="true" /><span>Brandon Forever 22 Legacy</span>
        </div>
        <h1 className="mt-5 font-serif text-4xl font-semibold sm:text-5xl">{albanian ? `Dhuroni për ${story.name}` : `Donate to help ${story.name}`}</h1>
        <p className="mt-5 text-base text-muted-foreground sm:text-lg">{albanian ? "Zgjidhni mënyrën e dhurimit:" : "Choose how to donate:"}</p>
        <div className="mt-6 grid gap-3">
          {story.options.map((option) => {
            const icon = option.id === "happypot" ? <Gift aria-hidden="true" /> : <HandHeart aria-hidden="true" />;
            return option.url ? (
              <Button key={option.id} asChild variant="destructive" className="h-14 w-full justify-between text-base"><a href={option.url} target="_blank" rel="noopener noreferrer"><span className="flex items-center gap-2">{icon}{option.name}</span><ArrowRight aria-hidden="true" /></a></Button>
            ) : (
              <Button key={option.id} disabled variant="outline" className="h-14 w-full justify-between text-base"><span className="flex items-center gap-2">{icon}{option.name}</span><span className="text-xs">{albanian ? "Së shpejti" : "Not available yet"}</span></Button>
            );
          })}
        </div>
        <p className="mt-10 font-handwriting text-3xl text-gold-deep">{t("donate.thanks")}</p>
      </main>
      <SiteFooter />
    </div>
  );
}
