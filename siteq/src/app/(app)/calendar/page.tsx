import { PageHeader } from "@/components/layout/page-header";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { demoCalendar, demoProjects } from "@/lib/mock-data";
import { formatDate } from "@/lib/utils";
import { CloudRain, Package, Search } from "lucide-react";

const typeIcons = {
  inspection: Search,
  delivery: Package,
  deadline: Search,
  weather: CloudRain,
};

export default function CalendarPage() {
  return (
    <>
      <PageHeader
        title="Calendar"
        description="Inspections, deliveries, deadlines, and weather alerts."
        breadcrumb="Upcoming events"
      />

      <div className="space-y-3">
        {demoCalendar.map((event) => {
          const Icon = typeIcons[event.type];
          const project = event.projectId
            ? demoProjects.find((p) => p.id === event.projectId)
            : null;

          return (
            <Card key={event.id} className="flex gap-4 p-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0f3f63]/10">
                <Icon className="h-5 w-5 text-[#0f3f63]" />
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-medium text-slate-900">{event.title}</p>
                  <Badge variant={event.type === "weather" ? "warning" : "muted"}>
                    {event.type}
                  </Badge>
                </div>
                <p className="text-sm text-slate-500">{formatDate(event.date)}</p>
                {project && (
                  <p className="text-sm text-slate-600 mt-1">{project.address.split(",")[0]}</p>
                )}
              </div>
            </Card>
          );
        })}
      </div>
    </>
  );
}
