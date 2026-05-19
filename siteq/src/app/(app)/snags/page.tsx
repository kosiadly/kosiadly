import { PageHeader } from "@/components/layout/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { demoProjects, demoSnags } from "@/lib/mock-data";
import { formatDate } from "@/lib/utils";
import { Plus } from "lucide-react";

const statusVariant: Record<string, "default" | "warning" | "info" | "success" | "muted"> = {
  new: "info",
  assigned: "warning",
  in_progress: "warning",
  waiting_approval: "default",
  closed: "success",
};

export default function SnagsPage() {
  return (
    <>
      <PageHeader
        title="Snagging"
        description="Track defects with before/after evidence and clear accountability."
        breadcrumb={`${demoSnags.filter((s) => s.status !== "closed").length} open`}
        actions={
          <Button>
            <Plus className="h-4 w-4" />
            New snag
          </Button>
        }
      />

      <div className="space-y-3">
        {demoSnags.map((snag) => {
          const project = demoProjects.find((p) => p.id === snag.projectId);
          return (
            <Card key={snag.id} className="p-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-semibold text-slate-900">{snag.title}</h3>
                    <Badge variant={statusVariant[snag.status] ?? "muted"}>
                      {snag.status.replace("_", " ")}
                    </Badge>
                  </div>
                  <p className="mt-1 text-sm text-slate-600">{snag.description}</p>
                  <p className="mt-2 text-sm text-slate-500">
                    {project?.address.split(",")[0]} · {snag.location}
                  </p>
                  {snag.deadline && (
                    <p className="mt-1 text-sm text-amber-600">
                      Deadline: {formatDate(snag.deadline)}
                    </p>
                  )}
                </div>
                <div className="flex gap-2">
                  <div className="h-16 w-16 rounded-xl bg-slate-200 flex items-center justify-center text-xs text-slate-500">
                    Before
                  </div>
                  <div className="h-16 w-16 rounded-xl bg-slate-100 flex items-center justify-center text-xs text-slate-400 border-2 border-dashed border-slate-200">
                    After
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </>
  );
}
