import { PageHeader } from "@/components/layout/page-header";
import { StageTimeline } from "@/components/projects/stage-timeline";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ProgressBar } from "@/components/ui/progress-bar";
import { getProjectSummary } from "@/lib/ai-priorities";
import { demoPhotos, demoProjects, demoSnags } from "@/lib/mock-data";
import { formatCurrency, formatDate } from "@/lib/utils";
import { Camera, Check, CreditCard, ListChecks } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = demoProjects.find((p) => p.id === id);
  if (!project) notFound();

  const stage = project.stages.find((s) => s.id === project.currentStageId)!;
  const photos = demoPhotos.filter((p) => p.projectId === project.id);
  const snags = demoSnags.filter((s) => s.projectId === project.id);
  const summary = getProjectSummary(project.id);

  return (
    <>
      <PageHeader
        title={project.address.split(",")[0]}
        description={project.address}
        breadcrumb={`${project.type.toUpperCase()} · ${project.progressPercent}% complete`}
        actions={
          <Link href="/worker/upload">
            <Button>
              <Camera className="h-4 w-4" />
              Upload
            </Button>
          </Link>
        }
      />

      <Card className="border-[#0f3f63]/10 bg-gradient-to-r from-[#0f3f63]/5 to-transparent p-4">
        <p className="text-sm text-slate-600">
          <span className="font-medium text-[#0f3f63]">AI summary: </span>
          {summary}
        </p>
      </Card>

      <section className="space-y-3">
        <div className="flex justify-between text-sm">
          <span className="text-slate-500">Overall progress</span>
          <span className="font-medium">{project.progressPercent}%</span>
        </div>
        <ProgressBar value={project.progressPercent} />
        {project.paymentBlocked && (
          <Badge variant="danger" className="mt-2">
            Payment blocked — evidence required
          </Badge>
        )}
      </section>

      <section>
        <h2 className="mb-3 text-lg font-semibold">Stage workflow</h2>
        <Card className="p-4 overflow-hidden">
          <StageTimeline project={project} />
        </Card>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <Card>
          <h3 className="flex items-center gap-2 font-semibold">
            <ListChecks className="h-5 w-5 text-[#0f3f63]" />
            Current stage checklist
          </h3>
          <ul className="mt-4 space-y-2">
            {stage.checklist.map((item) => (
              <li
                key={item.id}
                className="flex items-center gap-3 rounded-xl bg-slate-50 px-3 py-2.5"
              >
                <div
                  className={`flex h-5 w-5 items-center justify-center rounded-md ${
                    item.completed ? "bg-emerald-500 text-white" : "border-2 border-slate-300"
                  }`}
                >
                  {item.completed && <Check className="h-3 w-3" />}
                </div>
                <span className={item.completed ? "text-slate-500 line-through" : ""}>
                  {item.label}
                </span>
              </li>
            ))}
          </ul>
        </Card>

        <Card>
          <h3 className="flex items-center gap-2 font-semibold">
            <Camera className="h-5 w-5 text-[#0f3f63]" />
            Evidence ({stage.uploadedPhotos}/{stage.requiredPhotos})
          </h3>
          <div className="mt-4 grid grid-cols-2 gap-2">
            {photos.map((photo) => (
              <div
                key={photo.id}
                className="aspect-[4/3] rounded-xl bg-slate-200 flex items-center justify-center text-xs text-slate-500"
              >
                {photo.category}
              </div>
            ))}
            {Array.from({ length: stage.requiredPhotos - stage.uploadedPhotos }).map(
              (_, i) => (
                <Link
                  key={i}
                  href="/worker/upload"
                  className="aspect-[4/3] rounded-xl border-2 border-dashed border-slate-200 flex items-center justify-center text-slate-400 hover:border-[#0f3f63]/50"
                >
                  + Add photo
                </Link>
              )
            )}
          </div>
        </Card>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        <Card className="p-4">
          <CreditCard className="h-5 w-5 text-slate-400" />
          <p className="mt-2 text-sm text-slate-500">Contract</p>
          <p className="text-lg font-semibold">{formatCurrency(project.contractValue)}</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-slate-500">Paid</p>
          <p className="text-lg font-semibold text-emerald-600">
            {formatCurrency(project.paidAmount)}
          </p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-slate-500">Open snags</p>
          <p className="text-lg font-semibold">{project.snagsOpen}</p>
        </Card>
      </section>

      {snags.length > 0 && (
        <section>
          <h2 className="mb-3 text-lg font-semibold">Snags on this project</h2>
          <div className="space-y-2">
            {snags.map((snag) => (
              <Card key={snag.id} className="flex justify-between p-4">
                <div>
                  <p className="font-medium">{snag.title}</p>
                  <p className="text-sm text-slate-500">{snag.location}</p>
                </div>
                <Badge variant="warning">{snag.status.replace("_", " ")}</Badge>
              </Card>
            ))}
          </div>
        </section>
      )}

      <p className="text-sm text-slate-500">
        Started {formatDate(project.startedAt)}
        {project.targetCompletion && ` · Target ${formatDate(project.targetCompletion)}`}
      </p>
    </>
  );
}
