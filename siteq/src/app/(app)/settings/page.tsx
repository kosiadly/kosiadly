import { PageHeader } from "@/components/layout/page-header";
import { Card } from "@/components/ui/card";
import { demoCompany } from "@/lib/mock-data";

export default function SettingsPage() {
  return (
    <>
      <PageHeader
        title="Settings"
        description="Company, notifications, and integrations."
        breadcrumb={demoCompany.name}
      />

      <Card>
        <h3 className="font-semibold">Company</h3>
        <p className="mt-1 text-sm text-slate-500">Multi-tenant SaaS — architecture ready</p>
        <dl className="mt-4 space-y-3 text-sm">
          <div className="flex justify-between">
            <dt className="text-slate-500">Name</dt>
            <dd className="font-medium">{demoCompany.name}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-slate-500">Region</dt>
            <dd className="font-medium">United Kingdom</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-slate-500">Project types</dt>
            <dd className="font-medium">EWI, ICF</dd>
          </div>
        </dl>
      </Card>

      <Card>
        <h3 className="font-semibold">Notifications</h3>
        <p className="mt-2 text-sm text-slate-600">
          Actionable alerts only — payment blockers, approvals, overdue snags.
        </p>
      </Card>

      <Card>
        <h3 className="font-semibold">Future integrations</h3>
        <ul className="mt-3 space-y-2 text-sm text-slate-600">
          <li>WhatsApp · Voice notes · Invoice OCR</li>
          <li>AI photo inspection · Weather engine</li>
          <li>Client portal · Supplier APIs</li>
        </ul>
      </Card>
    </>
  );
}
