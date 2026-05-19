import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { demoProjects } from "@/lib/mock-data";
import { BarChart3, Download, FileText } from "lucide-react";

export default function ReportsPage() {
  return (
    <>
      <PageHeader
        title="Reports"
        description="AI-generated summaries and exportable project documentation."
        breadcrumb="Analytics & exports"
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[
          { title: "Portfolio summary", desc: "Profit, blockers, and pipeline" },
          { title: "Evidence audit", desc: "Missing photos and approvals" },
          { title: "Team performance", desc: "Crew scores and snag rates" },
          { title: "Payment report", desc: "Released vs blocked milestones" },
          { title: "Snag analysis", desc: "Repeat issues by project type" },
          { title: "Client handover pack", desc: "Full evidence ZIP per project" },
        ].map((report) => (
          <Card key={report.title} className="flex flex-col">
            <FileText className="h-6 w-6 text-[#0f3f63]" />
            <h3 className="mt-3 font-semibold">{report.title}</h3>
            <p className="mt-1 flex-1 text-sm text-slate-500">{report.desc}</p>
            <Button variant="secondary" size="sm" className="mt-4 w-full">
              <Download className="h-4 w-4" />
              Generate
            </Button>
          </Card>
        ))}
      </div>

      <Card className="mt-6">
        <div className="flex items-center gap-2">
          <BarChart3 className="h-5 w-5 text-[#0f3f63]" />
          <h3 className="font-semibold">Quick stats</h3>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div>
            <p className="text-2xl font-semibold">{demoProjects.length}</p>
            <p className="text-sm text-slate-500">Active projects</p>
          </div>
          <div>
            <p className="text-2xl font-semibold">67%</p>
            <p className="text-sm text-slate-500">Avg completion</p>
          </div>
          <div>
            <p className="text-2xl font-semibold">6</p>
            <p className="text-sm text-slate-500">Open snags</p>
          </div>
          <div>
            <p className="text-2xl font-semibold">2</p>
            <p className="text-sm text-slate-500">Payment blockers</p>
          </div>
        </div>
      </Card>
    </>
  );
}
