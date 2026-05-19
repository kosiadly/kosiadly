import { StatCard } from "@/components/dashboard/stat-card";
import { PageHeader } from "@/components/layout/page-header";
import { ProjectCard } from "@/components/projects/project-card";
import { demoPayments, demoProjects, demoTeams } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";
import {
  AlertTriangle,
  Banknote,
  FolderKanban,
  TrendingUp,
  Users,
} from "lucide-react";

export default function OwnerDashboard() {
  const totalValue = demoProjects.reduce((s, p) => s + p.contractValue, 0);
  const totalPaid = demoProjects.reduce((s, p) => s + p.paidAmount, 0);
  const blockedPayments = demoPayments.filter((p) => p.status === "blocked");
  const blockedAmount = blockedPayments.reduce((s, p) => s + p.amount, 0);
  const atRisk = demoProjects.filter((p) => p.paymentBlocked || p.snagsOpen > 2);

  return (
    <>
      <PageHeader
        title="Owner dashboard"
        description="Money, projects, and risk — everything that affects profit."
        breadcrumb="Premier EWI Ltd"
      />

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Portfolio value"
          value={formatCurrency(totalValue)}
          subtext={`${formatCurrency(totalPaid)} collected`}
          icon={TrendingUp}
        />
        <StatCard
          label="Payments blocked"
          value={formatCurrency(blockedAmount)}
          subtext={`${blockedPayments.length} milestones waiting`}
          icon={Banknote}
          variant="danger"
        />
        <StatCard
          label="Active projects"
          value={demoProjects.length}
          subtext={`${atRisk.length} need attention`}
          icon={FolderKanban}
          variant="warning"
        />
        <StatCard
          label="Teams"
          value={demoTeams.length}
          subtext="Avg score 85%"
          icon={Users}
        />
      </section>

      <section>
        <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-slate-900">
          <AlertTriangle className="h-5 w-5 text-amber-500" />
          Projects needing attention
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {atRisk.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      </section>
    </>
  );
}
