import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "../components/site-header";
import { eras, methods } from "../lib/methods";
import { BookOpen } from "lucide-react";

export const Route = createFileRoute("/learn")({
  component: Learn,
});

function Learn() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex items-center gap-2 text-sm text-primary font-medium">
          <BookOpen className="h-4 w-4" /> Learning Mode
        </div>
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight mt-2">Evolution of SAP Data Architecture</h1>
        <p className="mt-2 text-muted-foreground">A timeline of how SAP data extraction &amp; analytics evolved.</p>

        <div className="relative mt-10 pl-8 border-l-2 border-border space-y-8">
          {eras.map((era, i) => {
            const methodsInEra = methods.filter((m) => m.era === era.id);
            return (
              <div key={era.id} className="relative">
                <div className="absolute -left-[42px] flex h-9 w-9 items-center justify-center rounded-full bg-gradient-hero text-primary-foreground font-semibold shadow-soft">
                  {i + 1}
                </div>
                <div className="rounded-2xl border border-border bg-gradient-card p-6 shadow-soft">
                  <h2 className="text-xl font-semibold">{era.label}</h2>
                  <p className="mt-2 text-muted-foreground">{era.description}</p>
                  {methodsInEra.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {methodsInEra.map((m) => (
                        <Link
                          key={m.slug}
                          to="/methods/$slug"
                          params={{ slug: m.slug }}
                          className="text-xs px-3 py-1.5 rounded-full bg-card border border-border hover:border-primary/40 hover:text-primary transition-colors"
                        >
                          {m.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
