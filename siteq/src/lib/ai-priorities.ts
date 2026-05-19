import { demoPayments, demoProjects, demoSnags } from "./mock-data";
import type { AIPriority } from "./types";

/** AI Priority Engine — surfaces what matters most financially */
export function computeAIPriorities(): AIPriority[] {
  const priorities: AIPriority[] = [];

  for (const project of demoProjects) {
    const currentStage = project.stages.find((s) => s.id === project.currentStageId);
    const missingPhotos =
      (currentStage?.requiredPhotos ?? 0) - (currentStage?.uploadedPhotos ?? 0);
    const incompleteChecklist =
      currentStage?.checklist.filter((c) => c.required && !c.completed).length ?? 0;

    if (project.paymentBlocked) {
      const payment = demoPayments.find(
        (p) => p.projectId === project.id && p.status === "blocked"
      );
      priorities.push({
        id: `pay-block-${project.id}`,
        severity: "critical",
        title: `Payment blocked — ${project.address.split(",")[0]}`,
        description:
          payment?.blockedReason ??
          "Missing evidence prevents payment release. No proof = no payment.",
        actionLabel: "Resolve blockers",
        actionHref: `/projects/${project.id}`,
        financialImpact: payment?.amount,
        projectId: project.id,
      });
    }

    if (missingPhotos > 0 && currentStage?.approvalStatus === "pending") {
      priorities.push({
        id: `photos-${project.id}`,
        severity: "high",
        title: `${missingPhotos} photos needed — ${project.currentStageId}`,
        description: `Upload ${missingPhotos} more photo(s) to unlock stage approval at ${project.address.split(",")[0]}.`,
        actionLabel: "Upload evidence",
        actionHref: `/projects/${project.id}?tab=evidence`,
        projectId: project.id,
      });
    }

    if (incompleteChecklist > 0) {
      priorities.push({
        id: `checklist-${project.id}`,
        severity: "medium",
        title: `Checklist incomplete — ${project.currentStageId}`,
        description: `${incompleteChecklist} required item(s) remaining before approval.`,
        actionLabel: "Complete checklist",
        actionHref: `/projects/${project.id}?tab=stages`,
        projectId: project.id,
      });
    }

    if (project.targetCompletion) {
      const daysLeft = Math.ceil(
        (new Date(project.targetCompletion).getTime() - Date.now()) /
          (1000 * 60 * 60 * 24)
      );
      if (daysLeft < 14 && project.progressPercent < 80) {
        priorities.push({
          id: `delay-${project.id}`,
          severity: daysLeft < 7 ? "critical" : "high",
          title: `Project at risk — ${daysLeft} days left`,
          description: `${project.address.split(",")[0]} is ${project.progressPercent}% complete with ${daysLeft} days to deadline.`,
          actionLabel: "View project",
          actionHref: `/projects/${project.id}`,
          projectId: project.id,
        });
      }
    }
  }

  const overdueSnags = demoSnags.filter(
    (s) =>
      s.deadline &&
      new Date(s.deadline) < new Date() &&
      s.status !== "closed"
  );
  for (const snag of overdueSnags) {
    const project = demoProjects.find((p) => p.id === snag.projectId);
    priorities.push({
      id: `snag-${snag.id}`,
      severity: "high",
      title: `Overdue snag — ${snag.title}`,
      description: `${project?.address.split(",")[0] ?? "Project"}: deadline passed.`,
      actionLabel: "View snag",
      actionHref: `/snags`,
      projectId: snag.projectId,
    });
  }

  const readyPayments = demoPayments.filter((p) => p.status === "ready");
  for (const payment of readyPayments) {
    const project = demoProjects.find((p) => p.id === payment.projectId);
    priorities.push({
      id: `pay-ready-${payment.id}`,
      severity: "low",
      title: `Payment ready to release`,
      description: `${payment.label} for ${project?.address.split(",")[0]} — £${payment.amount.toLocaleString()}.`,
      actionLabel: "Release payment",
      actionHref: "/payments",
      financialImpact: payment.amount,
      projectId: payment.projectId,
    });
  }

  const severityOrder = { critical: 0, high: 1, medium: 2, low: 3 };
  return priorities.sort(
    (a, b) =>
      severityOrder[a.severity] - severityOrder[b.severity] ||
      (b.financialImpact ?? 0) - (a.financialImpact ?? 0)
  );
}

export function getProjectSummary(projectId: string): string {
  const project = demoProjects.find((p) => p.id === projectId);
  if (!project) return "Project not found.";

  const stage = project.stages.find((s) => s.id === project.currentStageId);
  const blockers: string[] = [];

  if (project.paymentBlocked) blockers.push("payment blocked");
  if ((stage?.requiredPhotos ?? 0) > (stage?.uploadedPhotos ?? 0))
    blockers.push("missing photos");
  if (project.snagsOpen > 0) blockers.push(`${project.snagsOpen} open snags`);

  if (blockers.length === 0) {
    return `${project.address.split(",")[0]} is on track at ${project.progressPercent}% — ${project.currentStageId} stage awaiting approval.`;
  }

  return `${project.address.split(",")[0]}: ${blockers.join(", ")}. Current stage: ${project.currentStageId}.`;
}
