import { computeAIPriorities } from "@/lib/ai-priorities";
import { cn } from "@/lib/utils";
import { AlertTriangle, ChevronRight, Sparkles } from "lucide-react";
import Link from "next/link";
import { Badge } from "../ui/badge";
import { Card } from "../ui/card";

const severityStyles = {
  critical: "border-red-200 bg-red-50/50",
  high: "border-amber-200 bg-amber-50/50",
  medium: "border-sky-200 bg-sky-50/50",
  low: "border-slate-200 bg-slate-50/50",
};

const severityBadge = {
  critical: "danger" as const,
  high: "warning" as const,
  medium: "info" as const,
  low: "muted" as const,
};

export function AlertPanel({ className }: { className?: string }) {
  const priorities = computeAIPriorities().slice(0, 5);

  return (
    <aside className={cn("space-y-4", className)}>
      <Card className="border-[#0f3f63]/10 bg-gradient-to-br from-[#0f3f63]/5 to-white p-5">
        <div className="mb-3 flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-[#0f3f63]" />
          <h2 className="font-semibold text-slate-900">AI Assistant</h2>
        </div>
        <p className="text-sm text-slate-600">
          Prioritized by financial impact. No proof = no payment.
        </p>
      </Card>

      <Card className="p-5">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-semibold text-slate-900">Needs attention</h2>
          <Badge variant="danger">{priorities.filter((p) => p.severity === "critical").length} critical</Badge>
        </div>

        <ul className="space-y-3">
          {priorities.map((item) => (
            <li key={item.id}>
              <Link
                href={item.actionHref}
                className={cn(
                  "group block rounded-xl border p-4 transition-colors hover:border-[#0f3f63]/30",
                  severityStyles[item.severity]
                )}
              >
                <div className="mb-1 flex items-start justify-between gap-2">
                  <Badge variant={severityBadge[item.severity]}>{item.severity}</Badge>
                  {item.financialImpact && (
                    <span className="text-xs font-medium text-slate-600">
                      £{item.financialImpact.toLocaleString()}
                    </span>
                  )}
                </div>
                <p className="font-medium text-slate-900 group-hover:text-[#0f3f63]">
                  {item.title}
                </p>
                <p className="mt-1 text-sm text-slate-600 line-clamp-2">{item.description}</p>
                <span className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-[#0f3f63]">
                  {item.actionLabel}
                  <ChevronRight className="h-4 w-4" />
                </span>
              </Link>
            </li>
          ))}
        </ul>

        {priorities.length === 0 && (
          <div className="flex flex-col items-center py-8 text-center text-slate-500">
            <AlertTriangle className="mb-2 h-8 w-8 text-emerald-500" />
            <p className="text-sm">All clear — no blockers detected.</p>
          </div>
        )}
      </Card>
    </aside>
  );
}
