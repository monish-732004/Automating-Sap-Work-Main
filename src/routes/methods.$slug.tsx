import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Check, X, Users, Code2, ShieldCheck, Zap, Copy, Clock, Lightbulb, GitCompareArrows } from "lucide-react";
import { SiteHeader } from "../components/site-header";
import { FlowChart } from "../components/flow-chart";
import { getMethod, methods, type Method } from "../lib/methods";
import { Badge } from "../components/ui/badge";

export const Route = createFileRoute("/methods/$slug")({
  loader: ({ params }) => {
    const m = getMethod(params.slug);
    if (!m) throw notFound();
    return { method: m };
  },
  component: MethodPage,
  notFoundComponent: () => (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <div className="mx-auto max-w-3xl p-10 text-center">
        <h1 className="text-2xl font-semibold">Method not found</h1>
        <Link to="/" className="text-primary hover:underline mt-3 inline-block">Back to all methods</Link>
      </div>
    </div>
  ),
});

function MethodPage() {
  const { method: m } = Route.useLoaderData() as { method: Method };
  const alternatives = m.alternatives
    .map((name: string) => methods.find((x) => x.name === name))
    .filter(Boolean) as typeof methods;

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-8">
        <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-6">
          <ArrowLeft className="h-4 w-4" /> All methods
        </Link>

        {/* Header */}
        <div className="rounded-2xl border border-border bg-gradient-card p-6 sm:p-8 shadow-soft">
          <div className="flex flex-wrap gap-2 mb-3">
            {m.categories.map((c) => <Badge key={c} variant="secondary">{c}</Badge>)}
            <Badge className="bg-primary/10 text-primary border-primary/20">{m.era}</Badge>
          </div>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">{m.name}</h1>
          <p className="mt-3 text-lg text-muted-foreground">{m.short}</p>

          <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
            <Stat icon={<Clock className="h-4 w-4" />} label="Latency" value={m.real_time} />
            <Stat icon={<Copy className="h-4 w-4" />} label="Copies Data" value={m.data_copy} />
            <Stat icon={<Zap className="h-4 w-4" />} label="Complexity" value={m.complexity} />
            <Stat icon={<GitCompareArrows className="h-4 w-4" />} label="Era" value={m.era} />
          </div>
        </div>

        {/* Overview */}
        <Section title="Overview">
          <p className="text-foreground/90 leading-relaxed">{m.what_is_it}</p>
          <h4 className="mt-5 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Purpose</h4>
          <ul className="mt-2 grid sm:grid-cols-2 gap-2">
            {m.purpose.map((p) => (
              <li key={p} className="flex gap-2 text-sm">
                <Check className="h-4 w-4 text-primary mt-0.5 shrink-0" /> {p}
              </li>
            ))}
          </ul>
          <h4 className="mt-5 text-sm font-semibold uppercase tracking-wider text-muted-foreground">When is it used?</h4>
          <p className="mt-2 text-sm text-foreground/90">{m.when_used}</p>
        </Section>

        {/* Flow */}
        <Section title="Architecture Flow">
          <FlowChart nodes={m.flowchart} />
        </Section>

        {/* Pros / Cons */}
        <div className="mt-6 grid md:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-success/30 bg-success/5 p-6">
            <h3 className="font-semibold text-success flex items-center gap-2 mb-3"><Check className="h-4 w-4" /> Pros</h3>
            <ul className="space-y-2">
              {m.pros.map((p) => (
                <li key={p} className="flex gap-2 text-sm"><Check className="h-4 w-4 text-success mt-0.5 shrink-0" /> {p}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-destructive/30 bg-destructive/5 p-6">
            <h3 className="font-semibold text-destructive flex items-center gap-2 mb-3"><X className="h-4 w-4" /> Limitations</h3>
            <ul className="space-y-2">
              {m.limitations.map((p) => (
                <li key={p} className="flex gap-2 text-sm"><X className="h-4 w-4 text-destructive mt-0.5 shrink-0" /> {p}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Permissions */}
        <Section title="Permissions Required">
          <div className="grid md:grid-cols-3 gap-4">
            <PermCard icon={<Users className="h-4 w-4" />} title="End User" items={m.permissions.end_user} />
            <PermCard icon={<Code2 className="h-4 w-4" />} title="Developer" items={m.permissions.developer} />
            <PermCard icon={<ShieldCheck className="h-4 w-4" />} title="Administrator" items={m.permissions.administrator} />
          </div>
        </Section>

        {/* Use cases */}
        <Section title="Best Use Cases" icon={<Lightbulb className="h-4 w-4" />}>
          <div className="flex flex-wrap gap-2">
            {m.use_cases.map((u) => (
              <span key={u} className="rounded-full bg-accent text-accent-foreground px-3 py-1.5 text-sm font-medium">{u}</span>
            ))}
          </div>
        </Section>

        {/* Alternatives */}
        {alternatives.length > 0 && (
          <Section title="Alternatives">
            <div className="grid sm:grid-cols-2 gap-3">
              {alternatives.map((a) => (
                <Link
                  key={a.slug}
                  to="/methods/$slug"
                  params={{ slug: a.slug }}
                  className="rounded-xl border border-border bg-card p-4 hover:border-primary/40 hover:shadow-soft transition-all"
                >
                  <div className="font-medium">{a.name}</div>
                  <div className="text-sm text-muted-foreground line-clamp-1 mt-0.5">{a.short}</div>
                </Link>
              ))}
            </div>
          </Section>
        )}
      </div>
    </div>
  );
}

function Stat({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border bg-card p-3">
      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">{icon}{label}</div>
      <div className="mt-1 font-semibold text-sm">{value}</div>
    </div>
  );
}

function Section({ title, icon, children }: { title: string; icon?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="mt-8">
      <h2 className="flex items-center gap-2 text-lg font-semibold mb-3">{icon}{title}</h2>
      <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">{children}</div>
    </section>
  );
}

function PermCard({ icon, title, items }: { icon: React.ReactNode; title: string; items: string[] }) {
  return (
    <div className="rounded-xl border border-border bg-background/50 p-4">
      <div className="flex items-center gap-2 font-medium text-sm mb-3">{icon}{title}</div>
      <ul className="space-y-1.5 text-sm text-muted-foreground">
        {items.map((i) => <li key={i}>· {i}</li>)}
      </ul>
    </div>
  );
}
