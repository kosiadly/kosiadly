import { PROJECT_STAGES } from "@/lib/constants";
import type { Project } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Check, Lock } from "lucide-react";
import { Badge } from "../ui/badge";

export function StageTimeline({ project }: { project: Project }) {
  const currentOrder =
    PROJECT_STAGES.find((s) => s.id === project.currentStageId)?.order ?? 0;

  return (
    <div className="overflow-x-auto pb-2">
      <ol className="flex min-w-max gap-1">
        {PROJECT_STAGES.map((stageDef) => {
          const stage = project.stages.find((s) => s.id === stageDef.id);
          const isPast = stageDef.order < currentOrder;
          const isCurrent = stageDef.id === project.currentStageId;
          const isLocked = stage?.approvalStatus === "locked";

          return (
            <li
              key={stageDef.id}
              className={cn(
                "flex flex-col items-center rounded-xl px-2 py-2 min-w-[4.5rem]",
                isCurrent && "bg-[#0f3f63]/10 ring-2 ring-[#0f3f63]/30",
                isPast && !isCurrent && "opacity-80"
              )}
            >
              <div
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-full text-xs font-medium",
                  isPast && "bg-emerald-500 text-white",
                  isCurrent && "bg-[#0f3f63] text-white",
                  isLocked && !isPast && "bg-slate-200 text-slate-500"
                )}
              >
                {isPast ? (
                  <Check className="h-4 w-4" />
                ) : isLocked ? (
                  <Lock className="h-3.5 w-3.5" />
                ) : (
                  stageDef.order
                )}
              </div>
              <span
                className={cn(
                  "mt-1 text-[10px] font-medium text-center leading-tight",
                  isCurrent ? "text-[#0f3f63]" : "text-slate-500"
                )}
              >
                {stageDef.shortLabel}
              </span>
              {isCurrent && stage && (
                <Badge
                  variant={
                    stage.approvalStatus === "approved"
                      ? "success"
                      : stage.approvalStatus === "rejected"
                        ? "danger"
                        : "warning"
                  }
                  className="mt-1 text-[9px] px-1"
                >
                  {stage.approvalStatus}
                </Badge>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
