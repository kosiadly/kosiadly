import { PageHeader } from "@/components/layout/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { demoProjects, demoSnags } from "@/lib/mock-data";
import { Camera, CheckSquare, ListTodo } from "lucide-react";
import Link from "next/link";

export default function TeamLeaderDashboard() {
  const todayProject = demoProjects[0];
  const teamSnags = demoSnags.filter((s) => s.projectId === todayProject.id);

  return (
    <>
      <PageHeader
        title="Today's job"
        description={todayProject.address}
        breadcrumb="Alpha Crew"
        actions={
          <Link href="/worker/upload">
            <Button size="lg">
              <Camera className="h-5 w-5" />
              Upload photos
            </Button>
          </Link>
        }
      />

      <Card className="border-[#0f3f63]/20 bg-[#0f3f63]/5">
        <p className="text-sm font-medium text-[#0f3f63]">Current stage</p>
        <p className="mt-1 text-2xl font-semibold capitalize text-slate-900">
          {todayProject.currentStageId.replace("_", " ")}
        </p>
        <p className="mt-2 text-slate-600">
          2 of 4 photos uploaded · 1 checklist item remaining
        </p>
      </Card>

      <section className="grid gap-4 sm:grid-cols-2">
        <Link href="/worker/upload">
          <Card className="flex items-center gap-4 p-5 hover:shadow-md transition-shadow cursor-pointer">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0f3f63] text-white">
              <Camera className="h-6 w-6" />
            </div>
            <div>
              <p className="font-semibold">Upload evidence</p>
              <p className="text-sm text-slate-500">GPS + timestamp auto-saved</p>
            </div>
          </Card>
        </Link>
        <Link href={`/projects/${todayProject.id}?tab=stages`}>
          <Card className="flex items-center gap-4 p-5 hover:shadow-md transition-shadow cursor-pointer">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
              <CheckSquare className="h-6 w-6" />
            </div>
            <div>
              <p className="font-semibold">Stage checklist</p>
              <p className="text-sm text-slate-500">Tap to complete items</p>
            </div>
          </Card>
        </Link>
      </section>

      <section>
        <h2 className="mb-3 flex items-center gap-2 text-lg font-semibold">
          <ListTodo className="h-5 w-5" />
          Open snags ({teamSnags.length})
        </h2>
        <div className="space-y-2">
          {teamSnags.map((snag) => (
            <Card key={snag.id} className="p-4">
              <div className="flex justify-between gap-2">
                <p className="font-medium">{snag.title}</p>
                <Badge variant="warning">{snag.status.replace("_", " ")}</Badge>
              </div>
              <p className="mt-1 text-sm text-slate-500">{snag.location}</p>
            </Card>
          ))}
        </div>
      </section>
    </>
  );
}
