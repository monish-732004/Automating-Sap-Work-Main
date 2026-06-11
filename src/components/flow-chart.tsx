import { ChevronDown } from "lucide-react";

export function FlowChart({ nodes }: { nodes: string[] }) {
  return (
    <div className="flex flex-col items-center gap-2 py-4">
      {nodes.map((n, i) => (
        <div key={i} className="flex flex-col items-center gap-2 w-full max-w-md">
          <div className="w-full rounded-xl border border-border bg-gradient-card px-5 py-3 text-center shadow-soft">
            <span className="text-sm font-medium">{n}</span>
          </div>
          {i < nodes.length - 1 && <ChevronDown className="h-5 w-5 text-primary/60" />}
        </div>
      ))}
    </div>
  );
}
