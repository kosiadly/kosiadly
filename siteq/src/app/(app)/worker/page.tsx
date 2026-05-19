import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { demoProjects } from "@/lib/mock-data";
import { Camera, MapPin } from "lucide-react";
import Link from "next/link";

export default function WorkerDashboard() {
  const project = demoProjects[0];
  const stage = project.stages.find((s) => s.id === project.currentStageId)!;

  return (
    <div className="space-y-6 max-w-lg mx-auto">
      <PageHeader title="Today" description="Your job for today" />

      <Card className="p-6 text-center">
        <MapPin className="mx-auto h-6 w-6 text-[#0f3f63]" />
        <h2 className="mt-3 text-xl font-semibold text-slate-900 leading-snug">
          {project.address.split(",")[0]}
        </h2>
        <p className="mt-1 text-slate-500">{project.address.split(",").slice(1).join(",")}</p>
        <p className="mt-4 inline-block rounded-full bg-[#0f3f63]/10 px-4 py-1.5 text-sm font-medium text-[#0f3f63] capitalize">
          {project.currentStageId.replace("_", " ")} — upload {stage.requiredPhotos - stage.uploadedPhotos} photos
        </p>
      </Card>

      <Link href="/worker/upload" className="block">
        <Button size="lg" className="w-full h-16 text-lg">
          <Camera className="h-7 w-7" />
          Upload photo
        </Button>
      </Link>

      <Card className="p-4">
        <p className="text-sm font-medium text-slate-700">Today&apos;s task</p>
        <p className="mt-2 text-slate-600">
          Complete basecoat evidence — corner details and mesh coverage photos required.
        </p>
      </Card>
    </div>
  );
}
