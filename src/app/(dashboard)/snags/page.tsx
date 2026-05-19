"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  Loader2,
  Search,
  Clock,
  CheckCircle2,
  AlertOctagon,
  Filter,
  User,
  Calendar,
} from "lucide-react";
import { cn, formatDate, getSeverityColor } from "@/lib/utils";
import { SNAG_STATUSES } from "@/lib/constants";
import type { SnagType, ProjectWithRelations } from "@/lib/types";

const SEVERITY_OPTIONS = ["All", "LOW", "MEDIUM", "HIGH", "CRITICAL"];

const SEVERITY_BORDER: Record<string, string> = {
  CRITICAL: "border-l-red-500",
  HIGH: "border-l-orange-500",
  MEDIUM: "border-l-amber-500",
  LOW: "border-l-blue-400",
};

const STATUS_COLORS: Record<string, string> = {
  NEW: "bg-blue-100 text-blue-800",
  ASSIGNED: "bg-purple-100 text-purple-800",
  IN_PROGRESS: "bg-amber-100 text-amber-800",
  WAITING_APPROVAL: "bg-cyan-100 text-cyan-800",
  CLOSED: "bg-emerald-100 text-emerald-800",
};

export default function SnagsPage() {
  const [snags, setSnags] = useState<(SnagType & { project?: { id: string; name: string; address: string } })[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("All");
  const [severityFilter, setSeverityFilter] = useState("All");

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const projectsRes = await fetch("/api/projects");
        if (!projectsRes.ok) return;
        const projects: ProjectWithRelations[] = await projectsRes.json();

        const snagResults = await Promise.all(
          projects.map(async (project) => {
            try {
              const res = await fetch(`/api/projects/${project.id}/snags`);
              if (!res.ok) return [];
              const projectSnags: SnagType[] = await res.json();
              return projectSnags.map((s) => ({
                ...s,
                project: { id: project.id, name: project.name, address: project.address },
              }));
            } catch {
              return [];
            }
          })
        );

        if (!cancelled) setSnags(snagResults.flat());
      } catch {
        // silently handle
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => { cancelled = true; };
  }, []);

  const filtered = snags.filter((s) => {
    if (statusFilter !== "All" && s.status !== statusFilter) return false;
    if (severityFilter !== "All" && s.severity !== severityFilter) return false;
    return true;
  });

  const [weekStart] = useState(() => Date.now() - 7 * 86400000);

  const openSnags = snags.filter((s) => s.status !== "CLOSED");
  const criticalSnags = snags.filter((s) => s.severity === "CRITICAL" && s.status !== "CLOSED");
  const resolvedThisWeek = snags.filter(
    (s) => s.resolvedAt && new Date(s.resolvedAt) >= new Date(weekStart)
  );

  const kpis = [
    { label: "Total Snags", value: snags.length, icon: AlertTriangle, color: "text-gray-600" },
    { label: "Open Snags", value: openSnags.length, icon: Clock, color: "text-amber-600" },
    { label: "Critical Snags", value: criticalSnags.length, icon: AlertOctagon, color: "text-red-600" },
    { label: "Resolved This Week", value: resolvedThisWeek.length, icon: CheckCircle2, color: "text-emerald-600" },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <Loader2 className="h-8 w-8 animate-spin text-[#0f3f63]" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Snags</h1>
        <p className="text-gray-500 mt-1">Track and resolve all defects</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-xl border border-gray-100 bg-white p-5"
          >
            <div className="flex items-center gap-3 mb-2">
              <kpi.icon className={cn("h-5 w-5", kpi.color)} />
              <span className="text-sm text-gray-500">{kpi.label}</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">{kpi.value}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-gray-400" />
          <span className="text-sm font-medium text-gray-600">Status:</span>
          <div className="flex flex-wrap gap-1.5">
            {["All", ...SNAG_STATUSES.map((s) => s.value)].map((status) => {
              const label =
                status === "All"
                  ? "All"
                  : SNAG_STATUSES.find((s) => s.value === status)?.label ?? status;
              return (
                <button
                  key={status}
                  onClick={() => setStatusFilter(status)}
                  className={cn(
                    "rounded-full px-3 py-1 text-xs font-medium transition-colors",
                    statusFilter === status
                      ? "bg-[#0f3f63] text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  )}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-gray-600">Severity:</span>
          <div className="flex flex-wrap gap-1.5">
            {SEVERITY_OPTIONS.map((sev) => (
              <button
                key={sev}
                onClick={() => setSeverityFilter(sev)}
                className={cn(
                  "rounded-full px-3 py-1 text-xs font-medium transition-colors",
                  severityFilter === sev
                    ? "bg-[#0f3f63] text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                )}
              >
                {sev === "All" ? "All" : sev.charAt(0) + sev.slice(1).toLowerCase()}
              </button>
            ))}
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-gray-100 bg-white p-12 text-center">
          <Search className="h-12 w-12 text-gray-300 mx-auto mb-3" />
          <h3 className="text-lg font-semibold text-gray-900 mb-1">No snags found</h3>
          <p className="text-sm text-gray-500">
            {snags.length > 0
              ? "Try adjusting your filters."
              : "No defects have been reported yet."}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((snag) => (
            <div
              key={snag.id}
              className={cn(
                "rounded-xl border border-gray-100 bg-white p-5 border-l-4 transition-shadow hover:shadow-sm",
                SEVERITY_BORDER[snag.severity] ?? "border-l-gray-300"
              )}
            >
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-1.5">
                    <h3 className="font-semibold text-gray-900 truncate">
                      {snag.title}
                    </h3>
                    <span
                      className={cn(
                        "inline-flex rounded-full px-2 py-0.5 text-xs font-medium",
                        getSeverityColor(snag.severity)
                      )}
                    >
                      {snag.severity}
                    </span>
                    <span
                      className={cn(
                        "inline-flex rounded-full px-2 py-0.5 text-xs font-medium",
                        STATUS_COLORS[snag.status] ?? "bg-gray-100 text-gray-600"
                      )}
                    >
                      {SNAG_STATUSES.find((s) => s.value === snag.status)?.label ?? snag.status}
                    </span>
                  </div>
                  {snag.project && (
                    <Link
                      href={`/projects/${snag.project.id}`}
                      className="text-sm text-[#0f3f63] hover:underline"
                    >
                      {snag.project.name}
                    </Link>
                  )}
                </div>

                <div className="flex flex-col items-end gap-1 text-xs text-gray-500 shrink-0">
                  {snag.assignedTo && (
                    <span className="flex items-center gap-1">
                      <User className="h-3.5 w-3.5" />
                      {snag.assignedTo.name}
                    </span>
                  )}
                  {snag.deadline && (
                    <span className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      Due {formatDate(snag.deadline)}
                    </span>
                  )}
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" />
                    {formatDate(snag.createdAt)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
