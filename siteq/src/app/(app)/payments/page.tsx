import { PageHeader } from "@/components/layout/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { demoPayments, demoProjects } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";
import { Lock, Unlock } from "lucide-react";
import Link from "next/link";

export default function PaymentsPage() {
  const blocked = demoPayments.filter((p) => p.status === "blocked");
  const ready = demoPayments.filter((p) => p.status === "ready");

  return (
    <>
      <PageHeader
        title="Payments"
        description="No proof = no payment. Release only when stages are approved."
        breadcrumb="Payment release system"
      />

      <Card className="border-[#0f3f63]/20 bg-[#0f3f63]/5 p-5">
        <p className="font-medium text-[#0f3f63]">Core rule</p>
        <p className="mt-1 text-slate-700">
          Every milestone requires evidence, checklist completion, and PM approval before
          funds can be released.
        </p>
      </Card>

      <section>
        <h2 className="mb-3 flex items-center gap-2 text-lg font-semibold text-red-700">
          <Lock className="h-5 w-5" />
          Blocked ({blocked.length})
        </h2>
        <div className="space-y-3">
          {blocked.map((payment) => {
            const project = demoProjects.find((p) => p.id === payment.projectId);
            return (
              <Card key={payment.id} className="p-5 border-red-100">
                <div className="flex flex-col gap-3 sm:flex-row sm:justify-between">
                  <div>
                    <p className="font-semibold">{payment.label}</p>
                    <p className="text-sm text-slate-500">{project?.address}</p>
                    <p className="mt-2 text-sm text-red-600">{payment.blockedReason}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-semibold">{formatCurrency(payment.amount)}</p>
                    <Link href={`/projects/${payment.projectId}`}>
                      <Button variant="secondary" size="sm" className="mt-2">
                        View evidence
                      </Button>
                    </Link>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </section>

      <section>
        <h2 className="mb-3 flex items-center gap-2 text-lg font-semibold text-emerald-700">
          <Unlock className="h-5 w-5" />
          Ready to release ({ready.length})
        </h2>
        <div className="space-y-3">
          {ready.map((payment) => {
            const project = demoProjects.find((p) => p.id === payment.projectId);
            return (
              <Card key={payment.id} className="p-5 border-emerald-100">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="font-semibold">{payment.label}</p>
                    <p className="text-sm text-slate-500">{project?.address}</p>
                    <Badge variant="success" className="mt-2">
                      All evidence approved
                    </Badge>
                  </div>
                  <div className="flex items-center gap-3">
                    <p className="text-xl font-semibold">{formatCurrency(payment.amount)}</p>
                    <Button>Release payment</Button>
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
