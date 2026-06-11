import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { SiteHeader } from "../components/site-header";
import { methods, allTags } from "../lib/methods";
import { Check, Minus } from "lucide-react";

export const Route = createFileRoute("/compare")({
  component: Compare,
});

function Compare() {
  const [filters, setFilters] = useState<Set<string>>(new Set());

  const toggle = (id: string) => {
    setFilters((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const rows = useMemo(() => {
    if (filters.size === 0) return methods;
    return methods.filter((m) => Array.from(filters).every((f) => m.tags.includes(f)));
  }, [filters]);

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">SAP Data Strategy Comparison</h1>
        <p className="mt-2 text-muted-foreground">Compare every method side by side. Filter to narrow down.</p>

        <div className="mt-6 flex flex-wrap gap-2">
          {allTags.map((t) => {
            const active = filters.has(t.id);
            return (
              <button
                key={t.id}
                onClick={() => toggle(t.id)}
                className={`px-3 py-1.5 text-xs rounded-full border transition-colors ${active ? "bg-primary text-primary-foreground border-primary" : "bg-card hover:bg-secondary border-border"}`}
              >
                {t.label}
              </button>
            );
          })}
          {filters.size > 0 && (
            <button onClick={() => setFilters(new Set())} className="text-xs text-muted-foreground underline ml-2">Clear</button>
          )}
        </div>

        <div className="mt-6 overflow-x-auto rounded-2xl border border-border bg-card shadow-soft">
          <table className="w-full text-sm">
            <thead className="bg-secondary/60 text-left">
              <tr className="[&>th]:px-4 [&>th]:py-3 [&>th]:font-semibold [&>th]:text-xs [&>th]:uppercase [&>th]:tracking-wider [&>th]:text-muted-foreground">
                <th>Method</th>
                <th>Real-Time</th>
                <th>Copies Data</th>
                <th>Category</th>
                <th>Complexity</th>
                <th>Era</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((m) => (
                <tr key={m.slug} className="border-t border-border hover:bg-secondary/40 transition-colors">
                  <td className="px-4 py-3">
                    <Link to="/methods/$slug" params={{ slug: m.slug }} className="font-medium hover:text-primary">{m.name}</Link>
                    <div className="text-xs text-muted-foreground line-clamp-1">{m.short}</div>
                  </td>
                  <td className="px-4 py-3">
                    <Pill text={m.real_time} tone={m.real_time === "Real-Time" ? "success" : m.real_time === "Near Real-Time" ? "info" : "muted"} />
                  </td>
                  <td className="px-4 py-3">
                    {m.data_copy === "Yes" ? <Check className="h-4 w-4 text-warning" /> : m.data_copy === "No" ? <Minus className="h-4 w-4 text-success" /> : <span className="text-xs text-muted-foreground">Optional</span>}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{m.categories.join(", ")}</td>
                  <td className="px-4 py-3"><Pill text={m.complexity} tone={m.complexity === "Low" ? "success" : m.complexity === "Medium" ? "info" : "warning"} /></td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">{m.era}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function Pill({ text, tone }: { text: string; tone: "success" | "info" | "warning" | "muted" }) {
  const map = {
    success: "bg-success/15 text-success border-success/30",
    info: "bg-info/15 text-info border-info/30",
    warning: "bg-warning/15 text-warning-foreground border-warning/40",
    muted: "bg-muted text-muted-foreground border-border",
  } as const;
  return <span className={`inline-block text-[11px] font-medium px-2 py-0.5 rounded-full border ${map[tone]}`}>{text}</span>;
}
