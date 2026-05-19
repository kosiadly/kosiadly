import type { Project } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";
import { MapPin, AlertCircle } from "lucide-react";
import Link from "next/link";
import { Badge } from "../ui/badge";
import { Card } from "../ui/card";
import { ProgressBar } from "../ui/progress-bar";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link href={`/projects/${project.id}`}>
      <Card className="transition-shadow hover:shadow-md">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 text-slate-500">
              <MapPin className="h-4 w-4 shrink-0" />
              <span className="text-xs font-medium uppercase tracking-wide">
                {project.type}
              </span>
            </div>
            <h3 className="mt-1 font-semibold text-slate-900 line-clamp-2">
              {project.address}
            </h3>
          </div>
          {project.paymentBlocked && (
            <Badge variant="danger" className="shrink-0">
              <AlertCircle className="mr-1 h-3 w-3 inline" />
              Blocked
            </Badge>
          )}
        </div>

        <div className="mt-4 space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-slate-500">Progress</span>
            <span className="font-medium text-slate-900">{project.progressPercent}%</span>
          </div>
          <ProgressBar value={project.progressPercent} />
        </div>

        <div className="mt-4 flex flex-wrap gap-2 text-sm text-slate-600">
          <span className="rounded-lg bg-slate-50 px-2 py-1 capitalize">
            {project.currentStageId.replace("_", " ")}
          </span>
          {project.snagsOpen > 0 && (
            <span className="rounded-lg bg-amber-50 px-2 py-1 text-amber-700">
              {project.snagsOpen} snags
            </span>
          )}
        </div>

        <div className="mt-4 flex justify-between border-t border-slate-100 pt-4 text-sm">
          <span className="text-slate-500">{formatCurrency(project.contractValue)}</span>
          <span className="font-medium text-emerald-600">
            {formatCurrency(project.paidAmount)} paid
          </span>
        </div>
      </Card>
    </Link>
  );
}
