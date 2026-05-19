import { PageHeader } from "@/components/layout/page-header";
import { Card } from "@/components/ui/card";
import { ProgressBar } from "@/components/ui/progress-bar";
import { demoTeams, demoUsers } from "@/lib/mock-data";

export default function TeamsPage() {
  return (
    <>
      <PageHeader
        title="Teams"
        description="Crew performance, assignments, and accountability."
        breadcrumb={`${demoTeams.length} active crews`}
      />

      <div className="grid gap-4 md:grid-cols-2">
        {demoTeams.map((team) => {
          const leader = demoUsers.find((u) => u.id === team.leaderId);
          return (
            <Card key={team.id}>
              <div className="flex justify-between">
                <div>
                  <h3 className="font-semibold text-slate-900">{team.name}</h3>
                  <p className="text-sm text-slate-500">Lead: {leader?.name}</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-semibold text-[#0f3f63]">
                    {team.performanceScore}%
                  </p>
                  <p className="text-xs text-slate-500">Performance</p>
                </div>
              </div>
              <ProgressBar value={team.performanceScore} className="mt-4" />
              <p className="mt-3 text-sm text-slate-600">
                {team.memberIds.length} workers assigned
              </p>
            </Card>
          );
        })}
      </div>
    </>
  );
}
