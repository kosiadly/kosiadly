import { PageHeader } from "@/components/layout/page-header";
import { ProjectCard } from "@/components/projects/project-card";
import { Button } from "@/components/ui/button";
import { demoProjects } from "@/lib/mock-data";
import { Plus } from "lucide-react";

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        title="Projects"
        description="All active and completed jobs across your company."
        breadcrumb={`${demoProjects.length} projects`}
        actions={
          <Button>
            <Plus className="h-4 w-4" />
            New project
          </Button>
        }
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {demoProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </>
  );
}
