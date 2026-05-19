import {
  AlertTriangle,
  Banknote,
  Bell,
  Bot,
  Building2,
  CalendarDays,
  Camera,
  CheckCircle2,
  ClipboardCheck,
  Clock3,
  DollarSign,
  FileText,
  HardHat,
  Lock,
  MapPin,
  Route,
  Search,
  ShieldCheck,
  Sparkles,
  Smartphone,
  TrendingUp,
  Users,
  Wrench,
  XCircle,
  Zap,
} from "lucide-react";
import type { ComponentType } from "react";

type IconComponent = ComponentType<{
  size?: number;
  strokeWidth?: number;
  className?: string;
}>;

type StageStatus = "approved" | "ready" | "review" | "blocked" | "locked";

type Stage = {
  name: string;
  photos: number;
  checklist: string;
  approval: string;
  status: StageStatus;
};

type Project = {
  name: string;
  address: string;
  type: string;
  team: string;
  progress: number;
  evidence: string;
  payments: string;
  snags: string;
  materials: string;
  approvals: string;
};

const modules: Array<{ name: string; note: string; icon: IconComponent }> = [
  { name: "Authentication", note: "Role-based access", icon: Lock },
  { name: "Projects", note: "Address, type, team, notes", icon: Building2 },
  { name: "Dashboard", note: "Money, risk, progress", icon: TrendingUp },
  { name: "Photo evidence", note: "GPS, time, stage tags", icon: Camera },
  { name: "Stage tracking", note: "Locked gate workflow", icon: Route },
  { name: "Checklists", note: "Required proof per stage", icon: ClipboardCheck },
  { name: "Snagging", note: "Before and after evidence", icon: Wrench },
  { name: "Approvals", note: "Approve or reject fast", icon: ShieldCheck },
  { name: "Payments", note: "Release only with proof", icon: Banknote },
  { name: "Reports", note: "Client and office packs", icon: FileText },
  { name: "Notifications", note: "Calm, actionable alerts", icon: Bell },
  { name: "Teams", note: "Leaders and workers", icon: Users },
  { name: "Workers", note: "Today, task, upload", icon: HardHat },
  { name: "Calendar", note: "Visits, deadlines, weather", icon: CalendarDays },
];

const roles: Array<{
  name: string;
  promise: string;
  focus: string;
  metrics: string[];
  icon: IconComponent;
}> = [
  {
    name: "Owner",
    promise: "Control the whole company.",
    focus: "Profit, payment blockers, delays, team performance.",
    metrics: ["EUR 186k ready", "7 blockers", "2 delayed jobs"],
    icon: DollarSign,
  },
  {
    name: "Office",
    promise: "Know what is missing instantly.",
    focus: "Documentation, approvals, payment readiness.",
    metrics: ["14 approvals due", "9 reports ready", "3 certs expiring"],
    icon: FileText,
  },
  {
    name: "Project manager",
    promise: "Approve, reject, and unblock work fast.",
    focus: "Quality control, stage gates, snags.",
    metrics: ["4 stages in review", "11 snags open", "92% evidence"],
    icon: ShieldCheck,
  },
  {
    name: "Team leader",
    promise: "Clear work with fewer messages.",
    focus: "Instructions, photos, checklists, next action.",
    metrics: ["1 task next", "6 photos needed", "0 typing required"],
    icon: ClipboardCheck,
  },
  {
    name: "Worker",
    promise: "Today job, today task, upload.",
    focus: "Simple mobile capture with no clutter.",
    metrics: ["Start task", "Upload proof", "Mark complete"],
    icon: Smartphone,
  },
];

const activeProject: Project = {
  name: "Harbour View Apartments",
  address: "Dock Road, Galway",
  type: "EWI retrofit",
  team: "Team Quinn",
  progress: 58,
  evidence: "92% complete",
  payments: "EUR 42,800 blocked",
  snags: "3 open",
  materials: "Primer delivered",
  approvals: "Basecoat waiting PM",
};

const stages: Stage[] = [
  { name: "Setup", photos: 8, checklist: "8/8", approval: "Approved", status: "approved" },
  { name: "SSWP", photos: 6, checklist: "7/7", approval: "Approved", status: "approved" },
  { name: "Protection", photos: 11, checklist: "9/9", approval: "Approved", status: "approved" },
  { name: "Materials", photos: 14, checklist: "10/10", approval: "Approved", status: "approved" },
  { name: "Boarding", photos: 27, checklist: "12/12", approval: "Approved", status: "approved" },
  { name: "Fixings", photos: 18, checklist: "11/11", approval: "Ready", status: "ready" },
  { name: "Basecoat", photos: 9, checklist: "8/10", approval: "PM review", status: "review" },
  { name: "Primer", photos: 2, checklist: "1/7", approval: "Blocked", status: "blocked" },
  { name: "Finish", photos: 0, checklist: "0/9", approval: "Locked", status: "locked" },
  { name: "Snagging", photos: 0, checklist: "0/6", approval: "Locked", status: "locked" },
  { name: "Completion", photos: 0, checklist: "0/8", approval: "Locked", status: "locked" },
  { name: "Payment Request", photos: 0, checklist: "0/5", approval: "Locked", status: "locked" },
  { name: "Closed", photos: 0, checklist: "0/3", approval: "Locked", status: "locked" },
];

const payments = [
  {
    title: "Basecoat milestone",
    amount: "EUR 42,800",
    status: "Blocked",
    reason: "2 checklist items and 6 GPS photos missing.",
  },
  {
    title: "Boarding retention",
    amount: "EUR 18,400",
    status: "Ready",
    reason: "Evidence pack approved and report generated.",
  },
  {
    title: "Snag release",
    amount: "EUR 9,200",
    status: "Locked",
    reason: "Waiting for finish stage approval.",
  },
];

const snags = [
  {
    title: "Mesh overlap incomplete at west corner",
    owner: "A. Byrne",
    due: "Today",
    status: "Waiting Approval",
    proof: "Before uploaded, after required",
  },
  {
    title: "Sill protection damaged on Block B",
    owner: "Team Quinn",
    due: "Tomorrow",
    status: "Assigned",
    proof: "Photo and material note attached",
  },
  {
    title: "Finish sample mismatch",
    owner: "PM review",
    due: "Fri",
    status: "In Progress",
    proof: "Client approval pending",
  },
];

const aiPriorities = [
  "Basecoat approval missing: EUR 42,800 cannot be released.",
  "Primer is starting before required Basecoat proof is complete.",
  "Team Quinn has 3 repeated snags on mesh overlap this month.",
  "Weather risk: high wind window may affect finish quality tomorrow.",
];

const evidenceTags = ["before", "materials", "boarding", "fixings", "mesh", "finish", "snags", "completion"];

const stageClass: Record<StageStatus, string> = {
  approved: "is-approved",
  ready: "is-ready",
  review: "is-review",
  blocked: "is-blocked",
  locked: "is-locked",
};

function App() {
  return (
    <div className="app-shell">
      <aside className="sidebar" aria-label="SITEQ navigation">
        <div className="brand">
          <div className="brand-mark">SQ</div>
          <div>
            <strong>SITEQ</strong>
            <span>Evidence-first construction OS</span>
          </div>
        </div>

        <nav className="module-nav">
          {modules.slice(0, 9).map((module) => (
            <a href={`#${module.name.toLowerCase().replaceAll(" ", "-")}`} key={module.name}>
              <module.icon size={18} />
              <span>{module.name}</span>
            </a>
          ))}
        </nav>

        <div className="proof-card">
          <Lock size={18} />
          <strong>No proof = no payment</strong>
          <p>Each stage needs photos, checklist completion, and approval before the next stage or payment unlocks.</p>
        </div>
      </aside>

      <main className="main-content">
        <section className="hero-section">
          <div className="eyebrow">
            <Sparkles size={16} />
            SITEQ command centre
          </div>
          <div className="hero-grid">
            <div>
              <h1>Control projects, proof, quality, and payments from one calm place.</h1>
              <p>
                Built for EWI and ICF contractors who need full evidence, faster approvals, fewer WhatsApp gaps,
                and clear financial control.
              </p>
              <div className="hero-actions">
                <a className="primary-action" href="#stage-tracking">
                  Review blocked stages
                  <Zap size={18} />
                </a>
                <a className="secondary-action" href="#photo-evidence">
                  Upload evidence
                </a>
              </div>
            </div>
            <div className="search-panel" id="search">
              <div className="search-bar">
                <Search size={18} />
                <span>Search projects, workers, snags, photos, addresses, invoices...</span>
              </div>
              <div className="quick-results">
                <span>Harbour View Apartments</span>
                <span>Basecoat approval</span>
                <span>Team Quinn</span>
              </div>
            </div>
          </div>
        </section>

        <section className="content-layout">
          <div className="primary-column">
            <section className="project-card" id="projects">
              <SectionHeader
                eyebrow="Current project"
                title={activeProject.name}
                description={`${activeProject.address} - ${activeProject.type} - ${activeProject.team}`}
              />
              <div className="project-meta-grid">
                <Metric label="Progress" value={`${activeProject.progress}%`} helper="Stage-gated completion" icon={TrendingUp} />
                <Metric label="Evidence" value={activeProject.evidence} helper="Auto-tagged and approved" icon={Camera} />
                <Metric label="Payments" value={activeProject.payments} helper="Blocked until proof clears" icon={Banknote} />
                <Metric label="Snags" value={activeProject.snags} helper="Before and after evidence" icon={Wrench} />
              </div>
              <div className="progress-shell" aria-label="Project progress">
                <div className="progress-fill" style={{ width: `${activeProject.progress}%` }} />
              </div>
              <div className="project-structure">
                {[
                  ["Materials", activeProject.materials],
                  ["Notes", "Client wants finish sample signed off"],
                  ["Approvals", activeProject.approvals],
                  ["Team", activeProject.team],
                ].map(([label, value]) => (
                  <div key={label}>
                    <span>{label}</span>
                    <strong>{value}</strong>
                  </div>
                ))}
              </div>
            </section>

            <section className="stage-card" id="stage-tracking">
              <SectionHeader
                eyebrow="Stage tracking"
                title="Locked workflow from setup to payment"
                description="Every stage shows photos, checklist progress, and approval. Missing proof locks the next step."
              />
              <div className="stage-list">
                {stages.map((stage, index) => (
                  <div className={`stage-row ${stageClass[stage.status]}`} key={stage.name}>
                    <div className="stage-index">{index + 1}</div>
                    <div className="stage-main">
                      <strong>{stage.name}</strong>
                      <span>{stage.photos} photos - checklist {stage.checklist}</span>
                    </div>
                    <StatusPill status={stage.approval} />
                  </div>
                ))}
              </div>
            </section>

            <section className="evidence-grid" id="photo-evidence">
              <div className="evidence-card">
                <SectionHeader
                  eyebrow="Photo evidence"
                  title="Fast mobile upload with automatic sorting"
                  description="Photos are tagged by stage, timestamped, GPS stamped, and added to the right evidence pack."
                />
                <div className="tag-cloud">
                  {evidenceTags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <div className="upload-box">
                  <Camera size={32} />
                  <strong>Worker capture</strong>
                  <p>Open job -> take photos -> confirm checklist -> submit for approval.</p>
                </div>
              </div>

              <div className="mobile-card" id="workers">
                <SectionHeader
                  eyebrow="Worker mode"
                  title="Today job. Today task. Upload proof."
                  description="A reduced mobile view for site workers with no unnecessary navigation."
                />
                <div className="phone-frame">
                  <div className="phone-top">
                    <span>Today</span>
                    <strong>Harbour View</strong>
                  </div>
                  <div className="phone-task">
                    <ClipboardCheck size={22} />
                    <div>
                      <strong>Finish Basecoat checklist</strong>
                      <span>6 photos and 2 checks required</span>
                    </div>
                  </div>
                  <button type="button">
                    <Camera size={18} />
                    Upload proof
                  </button>
                </div>
              </div>
            </section>

            <section className="payments-card" id="payments">
              <SectionHeader
                eyebrow="Payments"
                title="Payment release follows evidence approval"
                description="Office and owners see what can be invoiced, what is blocked, and exactly why."
              />
              <div className="payment-list">
                {payments.map((payment) => (
                  <article className="payment-row" key={payment.title}>
                    <div>
                      <strong>{payment.title}</strong>
                      <span>{payment.reason}</span>
                    </div>
                    <div className="payment-amount">
                      <strong>{payment.amount}</strong>
                      <StatusPill status={payment.status} />
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className="snag-card" id="snagging">
              <SectionHeader
                eyebrow="Snagging"
                title="Snags with ownership, deadlines, and before/after proof"
                description="Teams cannot hide issues because every snag has evidence, owner, due date, and approval status."
              />
              <div className="snag-list">
                {snags.map((snag) => (
                  <article className="snag-row" key={snag.title}>
                    <div className="snag-icon">
                      <Wrench size={18} />
                    </div>
                    <div>
                      <strong>{snag.title}</strong>
                      <span>{snag.owner} - due {snag.due} - {snag.proof}</span>
                    </div>
                    <StatusPill status={snag.status} />
                  </article>
                ))}
              </div>
            </section>

            <section className="roles-card" id="teams">
              <SectionHeader
                eyebrow="Role-based experience"
                title="Each person sees only what helps them act"
                description="Owners, office staff, PMs, team leaders, and workers get different levels of detail."
              />
              <div className="role-grid">
                {roles.map((role) => (
                  <article className="role-card" key={role.name}>
                    <role.icon size={22} />
                    <strong>{role.name}</strong>
                    <p>{role.promise}</p>
                    <span>{role.focus}</span>
                    <div>
                      {role.metrics.map((metric) => (
                        <small key={metric}>{metric}</small>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className="modules-card">
              <SectionHeader
                eyebrow="Core modules"
                title="SaaS-ready operating system modules"
                description="The foundation covers the requested platform areas and keeps future AI, OCR, WhatsApp, weather, and client portal features in mind."
              />
              <div className="module-grid">
                {modules.map((module) => (
                  <article id={module.name.toLowerCase().replaceAll(" ", "-")} key={module.name}>
                    <module.icon size={20} />
                    <div>
                      <strong>{module.name}</strong>
                      <span>{module.note}</span>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </div>

          <aside className="right-rail" aria-label="Risks, blockers, and AI recommendations">
            <div className="rail-card danger">
              <div>
                <AlertTriangle size={20} />
                <strong>Needs attention</strong>
              </div>
              <p>Basecoat approval missing. Next stage and EUR 42,800 payment are blocked.</p>
            </div>

            <div className="rail-card" id="approvals">
              <div>
                <ShieldCheck size={20} />
                <strong>Approval queue</strong>
              </div>
              <ul>
                <li><CheckCircle2 size={16} /> Boarding evidence approved</li>
                <li><Clock3 size={16} /> Fixings ready for PM</li>
                <li><XCircle size={16} /> Basecoat missing proof</li>
              </ul>
            </div>

            <div className="rail-card ai-card">
              <div>
                <Bot size={20} />
                <strong>AI priority engine</strong>
              </div>
              <p>Financial impact comes first. SITEQ highlights blockers that delay payment and quality sign-off.</p>
              <ol>
                {aiPriorities.map((priority) => (
                  <li key={priority}>{priority}</li>
                ))}
              </ol>
            </div>

            <div className="rail-card" id="notifications">
              <div>
                <Bell size={20} />
                <strong>Calm notifications</strong>
              </div>
              <p>Basecoat approval missing - payment cannot be released.</p>
              <p>Overdue snag assigned to Team Quinn needs after photo.</p>
            </div>

            <div className="rail-card" id="calendar">
              <div>
                <CalendarDays size={20} />
                <strong>Calendar</strong>
              </div>
              <p>Tomorrow: PM inspection, finish sample approval, wind risk review.</p>
            </div>
          </aside>
        </section>
      </main>
    </div>
  );
}

function SectionHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="section-header">
      <span>{eyebrow}</span>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}

function Metric({
  label,
  value,
  helper,
  icon: Icon,
}: {
  label: string;
  value: string;
  helper: string;
  icon: IconComponent;
}) {
  return (
    <article className="metric-card">
      <Icon size={20} />
      <span>{label}</span>
      <strong>{value}</strong>
      <small>{helper}</small>
    </article>
  );
}

function StatusPill({ status }: { status: string }) {
  const normalized = status.toLowerCase().replaceAll(" ", "-");

  return <span className={`status-pill status-${normalized}`}>{status}</span>;
}

export default App;
