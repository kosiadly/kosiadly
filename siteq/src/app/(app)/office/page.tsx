import { PageHeader } from "@/components/layout/page-header";
import { ProjectCard } from "@/components/projects/project-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { demoPayments, demoProjects } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";
import { CheckCircle, FileWarning, XCircle } from "lucide-react";
import Link from "next/link";

export default function OfficeDashboard() {
  const blocked = demoProjects.filter((p) => p.paymentBlocked);
  const ready = demoPayments.filter((p) => p.status === "ready");

  return (
    <>
      <PageHeader
        title="Office"
        description="Know what's blocked, what's missing, and what can be released."
        breadcrumb="Documentation & payments"
        actions={
          <Link href="/payments">
            <Button>Payment queue</Button>
          </Link>
        }
      />

      <section className="grid gap-4 md:grid-cols-3">
        <Card className="border-red-100 bg-red-50/30">
          <FileWarning className="h-6 w-6 text-red-600" />
          <p className="mt-2 text-2xl font-semibold">{blocked.length}</p>
          <p className="text-sm text-slate-600">Projects blocked</p>
        </Card>
        <Card className="border-emerald-100 bg-emerald-50/30">
          <CheckCircle className="h-6 w-6 text-emerald-600" />
          <p className="mt-2 text-2xl font-semibold">{ready.length}</p>
          <p className="text-sm text-slate-600">Ready to release</p>
        </Card>
        <Card>
          <XCircle className="h-6 w-6 text-amber-600" />
          <p className="mt-2 text-2xl font-semibold">
            {demoPayments.filter((p) => p.status === "blocked").length}
          </p>
          <p className="text-sm text-slate-600">Payment blockers</p>
        </Card>
      </section>

      <section>
        <h2 className="mb-4 text-lg font-semibold text-slate-900">Blocked — missing evidence</h2>
        <div className="space-y-3">
          {demoPayments
            .filter((p) => p.status === "blocked")
            .map((payment) => {
              const project = demoProjects.find((pr) => pr.id === payment.projectId);
              return (
                <Card key={payment.id} className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between p-4">
                  <div>
                    <p className="font-medium text-slate-900">{payment.label}</p>
                    <p className="text-sm text-slate-500">{project?.address}</p>
                    <p className="mt-1 text-sm text-red-600">{payment.blockedReason}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge variant="danger">{formatCurrency(payment.amount)}</Badge>
                    <Link href={`/projects/${payment.projectId}`}>
                      <Button size="sm" variant="secondary">
                        Resolve
                      </Button>
                    </Link>
                  </div>
                </Card>
              );
            })}
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-lg font-semibold text-slate-900">All projects</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {demoProjects.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      </section>
    </>
  );
}
