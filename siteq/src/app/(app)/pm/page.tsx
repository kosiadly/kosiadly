import { PageHeader } from "@/components/layout/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { demoProjects } from "@/lib/mock-data";
import { Check, X } from "lucide-react";
import Link from "next/link";

export default function PMDashboard() {
  const pendingApproval = demoProjects.filter((p) => {
    const stage = p.stages.find((s) => s.id === p.currentStageId);
    return stage?.approvalStatus === "pending";
  });

  return (
    <>
      <PageHeader
        title="Project Manager"
        description="Approve fast, reject fast, keep quality high."
        breadcrumb="Quality control"
      />

      <section>
        <h2 className="mb-4 text-lg font-semibold text-slate-900">
          Pending approvals ({pendingApproval.length})
        </h2>
        <div className="space-y-4">
          {pendingApproval.map((project) => {
            const stage = project.stages.find((s) => s.id === project.currentStageId)!;
            const photosNeeded = stage.requiredPhotos - stage.uploadedPhotos;
            const checklistIncomplete = stage.checklist.filter(
              (c) => c.required && !c.completed
            ).length;

            return (
              <Card key={project.id} className="p-5">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                  <div>
                    <h3 className="font-semibold text-slate-900">{project.address}</h3>
                    <p className="mt-1 text-sm text-slate-500 capitalize">
                      Stage: {project.currentStageId.replace("_", " ")}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {photosNeeded > 0 && (
                        <Badge variant="warning">{photosNeeded} photos missing</Badge>
                      )}
                      {checklistIncomplete > 0 && (
                        <Badge variant="warning">
                          {checklistIncomplete} checklist items
                        </Badge>
                      )}
                      {photosNeeded === 0 && checklistIncomplete === 0 && (
                        <Badge variant="success">Ready to approve</Badge>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Link href={`/projects/${project.id}`}>
                      <Button variant="secondary" size="sm">
                        Review evidence
                      </Button>
                    </Link>
                    <Button
                      size="sm"
                      variant="success"
                      disabled={photosNeeded > 0}
                    >
                      <Check className="h-4 w-4" />
                      Approve
                    </Button>
                    <Button size="sm" variant="danger">
                      <X className="h-4 w-4" />
                      Reject
                    </Button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </section>
    </>
  );
}
