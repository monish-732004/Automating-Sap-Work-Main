import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { SiteHeader } from "../components/site-header";
import { methods } from "../lib/methods";
import { ArrowRight, RotateCcw, Sparkles } from "lucide-react";

export const Route = createFileRoute("/decide")({
  component: Decide,
});

type Answers = {
  realtime: boolean | null;
  historical: boolean | null;
  warehouse: boolean | null;
  ml: boolean | null;
  integration: boolean | null;
  api: boolean | null;
};

const initial: Answers = { realtime: null, historical: null, warehouse: null, ml: null, integration: null, api: null };

const questions: { key: keyof Answers; q: string; hint: string }[] = [
  { key: "realtime", q: "Do you need real-time data?", hint: "Live S/4HANA tables vs. nightly batch." },
  { key: "historical", q: "Do you need historical data over years?", hint: "Long-term trend analysis & snapshots." },
  { key: "warehouse", q: "Do you need a full data warehouse?", hint: "Modeled marts, governance, history." },
  { key: "ml", q: "Are you building ML / data science workloads?", hint: "Feature engineering, training datasets." },
  { key: "integration", q: "Is this system-to-system integration?", hint: "Messages, events, transactions." },
  { key: "api", q: "Do you need to expose data as an API?", hint: "External consumers, web/mobile apps." },
];

function recommend(a: Answers): string[] {
  const recs = new Set<string>();
  if (a.api) { recs.add("OData Service"); recs.add("SAP APIs"); recs.add("SAP Integration Suite"); }
  if (a.integration) { recs.add("SAP Integration Suite"); recs.add("SAP Event Streams"); recs.add("RFC"); }
  if (a.ml) { recs.add("Snowflake"); recs.add("SAP Data Intelligence"); recs.add("Python Extraction"); }
  if (a.warehouse) { recs.add("SAP Datasphere"); recs.add("SAP BW/4HANA"); recs.add("Snowflake"); }
  if (a.historical && !a.warehouse) { recs.add("SAP BW/4HANA"); recs.add("Snowflake"); }
  if (a.realtime) { recs.add("CDS View"); recs.add("SAP HANA Direct Access"); recs.add("SAP SLT"); }
  if (recs.size === 0) { recs.add("CDS View"); recs.add("OData Service"); }
  return Array.from(recs);
}

function Decide() {
  const [a, setA] = useState<Answers>(initial);
  const answered = Object.values(a).every((v) => v !== null);
  const recs = answered ? recommend(a) : [];
  const recMethods = methods.filter((m) => recs.includes(m.name));

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex items-center gap-2 text-sm text-primary font-medium">
          <Sparkles className="h-4 w-4" /> Interactive Decision Tree
        </div>
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight mt-2">Which SAP Data Method Should I Use?</h1>
        <p className="mt-2 text-muted-foreground">Answer the questions below — we'll recommend matching methods.</p>

        <div className="mt-8 space-y-3">
          {questions.map((q) => (
            <div key={q.key} className="rounded-xl border border-border bg-card p-4 sm:p-5 flex items-center justify-between gap-4">
              <div>
                <div className="font-medium">{q.q}</div>
                <div className="text-xs text-muted-foreground mt-0.5">{q.hint}</div>
              </div>
              <div className="flex gap-2 shrink-0">
                {[
                  { v: true, label: "Yes" },
                  { v: false, label: "No" },
                ].map((opt) => {
                  const active = a[q.key] === opt.v;
                  return (
                    <button
                      key={opt.label}
                      onClick={() => setA({ ...a, [q.key]: opt.v })}
                      className={`px-4 py-1.5 rounded-md text-sm font-medium border transition-colors ${active ? "bg-primary text-primary-foreground border-primary" : "bg-background hover:bg-secondary border-border"}`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={() => setA(initial)}
          className="mt-4 inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground"
        >
          <RotateCcw className="h-3 w-3" /> Reset
        </button>

        {answered && (
          <div className="mt-8 rounded-2xl border border-primary/30 bg-gradient-card p-6 shadow-elevated">
            <h2 className="text-lg font-semibold">Recommended methods</h2>
            <p className="text-sm text-muted-foreground mt-1">Based on your answers, explore these first:</p>
            <div className="mt-4 grid sm:grid-cols-2 gap-3">
              {recMethods.map((m) => (
                <Link
                  key={m.slug}
                  to="/methods/$slug"
                  params={{ slug: m.slug }}
                  className="group rounded-xl border border-border bg-card p-4 hover:border-primary/40 hover:shadow-soft flex items-center justify-between gap-3"
                >
                  <div>
                    <div className="font-medium">{m.name}</div>
                    <div className="text-xs text-muted-foreground line-clamp-1">{m.short}</div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-primary opacity-0 group-hover:opacity-100 transition" />
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
