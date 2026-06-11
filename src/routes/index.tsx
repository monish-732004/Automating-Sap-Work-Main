import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, ArrowRight, Zap, Database, GitBranch, Copy, Sparkles } from "lucide-react";
import { SiteHeader } from "../components/site-header";
import { methods, allTags, type Method } from "../lib/methods";
import { Input } from "../components/ui/input";
import { Badge } from "../components/ui/badge";

export const Route = createFileRoute("/")({
  component: Home,
});

function realtimeColor(r: Method["real_time"]) {
  if (r === "Real-Time") return "bg-success/15 text-success border-success/30";
  if (r === "Near Real-Time") return "bg-info/15 text-info border-info/30";
  return "bg-muted text-muted-foreground border-border";
}

function Home() {
  const [q, setQ] = useState("");
  const [tag, setTag] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const query = q.toLowerCase().trim();
    return methods.filter((m) => {
      const matchQ =
        !query ||
        m.name.toLowerCase().includes(query) ||
        m.short.toLowerCase().includes(query) ||
        m.categories.some((c) => c.toLowerCase().includes(query));
      const matchTag = !tag || m.tags.includes(tag);
      return matchQ && matchTag;
    });
  }, [q, tag]);

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 bg-gradient-hero opacity-[0.08]" />
        <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-primary/20 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <Badge variant="secondary" className="mb-5 gap-1.5">
            <Sparkles className="h-3 w-3" /> Interactive SAP data knowledge base
          </Badge>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight max-w-3xl">
            Every way to <span className="text-primary">extract, integrate</span> and consume SAP data.
          </h1>
          <p className="mt-5 text-lg text-muted-foreground max-w-2xl">
            From classic BW to Datasphere, CDS Views to Snowflake — explore architectures, pros, limitations,
            permissions and decide what fits your landscape.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-3 max-w-2xl">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search methods, categories — e.g. 'real-time', 'ETL', 'OData'…"
                className="pl-10 h-11 bg-card shadow-soft"
              />
            </div>
            <Link
              to="/compare"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-5 h-11 text-sm font-medium text-primary-foreground hover:bg-primary/90 shadow-soft"
            >
              Compare methods <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            <button
              onClick={() => setTag(null)}
              className={`px-3 py-1.5 text-xs rounded-full border transition-colors ${!tag ? "bg-primary text-primary-foreground border-primary" : "bg-card hover:bg-secondary border-border"}`}
            >
              All ({methods.length})
            </button>
            {allTags.map((t) => {
              const count = methods.filter((m) => m.tags.includes(t.id)).length;
              const active = tag === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => setTag(active ? null : t.id)}
                  className={`px-3 py-1.5 text-xs rounded-full border transition-colors ${active ? "bg-primary text-primary-foreground border-primary" : "bg-card hover:bg-secondary border-border"}`}
                >
                  {t.label} <span className="opacity-60">({count})</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Cards */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-end justify-between mb-6">
          <div>
            <h2 className="text-xl font-semibold">{filtered.length} method{filtered.length !== 1 && "s"}</h2>
            <p className="text-sm text-muted-foreground">Tap any card to dive into architecture, pros &amp; permissions.</p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((m) => (
            <Link
              key={m.slug}
              to="/methods/$slug"
              params={{ slug: m.slug }}
              className="group relative rounded-2xl border border-border bg-gradient-card p-5 shadow-soft hover:shadow-elevated hover:-translate-y-0.5 transition-all"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Database className="h-5 w-5" />
                </div>
                <span className={`text-[10px] uppercase tracking-wider font-semibold px-2 py-1 rounded-full border ${realtimeColor(m.real_time)}`}>
                  {m.real_time}
                </span>
              </div>
              <h3 className="mt-4 text-base font-semibold tracking-tight">{m.name}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground line-clamp-2">{m.short}</p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {m.categories.slice(0, 2).map((c) => (
                  <Badge key={c} variant="secondary" className="text-[10px]">{c}</Badge>
                ))}
              </div>

              <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground border-t border-border pt-3">
                <span className="flex items-center gap-1.5">
                  <Copy className="h-3.5 w-3.5" /> Copies: <strong className="text-foreground">{m.data_copy}</strong>
                </span>
                <span className="flex items-center gap-1.5">
                  <GitBranch className="h-3.5 w-3.5" /> {m.complexity}
                </span>
              </div>

              <ArrowRight className="absolute top-5 right-5 h-4 w-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all text-primary" />
            </Link>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16 text-muted-foreground">
            <Zap className="h-8 w-8 mx-auto mb-3 opacity-40" />
            No methods match your search.
          </div>
        )}
      </section>

      <Footer />
    </div>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border mt-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 text-sm text-muted-foreground flex flex-col sm:flex-row gap-3 items-center justify-between">
        <span>SAP Data Navigator · Educational reference</span>
        <span>Built for SAP consultants, data engineers &amp; students.</span>
      </div>
    </footer>
  );
}
