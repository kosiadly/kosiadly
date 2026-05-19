"use client";

import { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import {
  FolderKanban,
  CheckCircle2,
  AlertTriangle,
  Clock,
  ShieldAlert,
  DollarSign,
  ArrowRight,
  Sparkles,
  Bell,
  CreditCard,
  Camera,
  Bug,
  BanknoteIcon,
  Loader2,
} from "lucide-react";
import { cn, formatCurrency, formatDate } from "@/lib/utils";

interface Project {
  id: string;
  name: string;
  address: string;
  status: string;
  progress: number;
  priority: string;
  projectType: string;
  isArchived: boolean;
  startDate: string | null;
  targetEndDate: string | null;
  team: { id: string; name: string; color: string } | null;
  manager: { id: string; name: string; email: string } | null;
  _count: { photos: number; snags: number; payments: number };
}

interface Payment {
  id: string;
  amount: number;
  description: string | null;
  status: string;
  invoiceRef: string | null;
  blockedReason: string | null;
  project: { id: string; name: string; address: string };
  createdAt: string;
}

interface Notification {
  id: string;
  title: string;
  message: string;
  type: string;
  isRead: boolean;
  actionUrl: string | null;
  createdAt: string;
}

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

function getStatusBadgeStyle(status: string): string {
  switch (status) {
    case "CLOSED":
      return "bg-emerald-50 text-emerald-700 border-emerald-200";
    case "SETUP":
      return "bg-slate-50 text-slate-600 border-slate-200";
    case "SNAGGING":
      return "bg-amber-50 text-amber-700 border-amber-200";
    case "COMPLETION":
    case "PAYMENT_REQUEST":
      return "bg-blue-50 text-blue-700 border-blue-200";
    default:
      return "bg-sky-50 text-sky-700 border-sky-200";
  }
}

function getNotificationIcon(type: string) {
  switch (type) {
    case "WARNING":
      return <AlertTriangle className="h-4 w-4 text-amber-500" />;
    case "PAYMENT":
      return <CreditCard className="h-4 w-4 text-blue-500" />;
    case "APPROVAL":
      return <CheckCircle2 className="h-4 w-4 text-emerald-500" />;
    case "SNAG":
      return <Bug className="h-4 w-4 text-red-500" />;
    case "ACTION":
      return <AlertTriangle className="h-4 w-4 text-orange-500" />;
    default:
      return <Bell className="h-4 w-4 text-gray-400" />;
  }
}

function formatRelative(date: string): string {
  const now = new Date();
  const d = new Date(date);
  const diffMs = now.getTime() - d.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return "just now";
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  return formatDate(date);
}

export default function DashboardPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [projectsRes, paymentsRes, notificationsRes] = await Promise.all([
          fetch("/api/projects"),
          fetch("/api/payments"),
          fetch("/api/notifications"),
        ]);

        if (projectsRes.ok) {
          const data = await projectsRes.json();
          setProjects(Array.isArray(data) ? data : []);
        }
        if (paymentsRes.ok) {
          const data = await paymentsRes.json();
          setPayments(Array.isArray(data) ? data : []);
        }
        if (notificationsRes.ok) {
          const data = await notificationsRes.json();
          setNotifications(Array.isArray(data) ? data : []);
        }
      } catch {
        // Silently handle fetch errors
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const activeProjects = useMemo(
    () => projects.filter((p) => !p.isArchived && p.status !== "CLOSED"),
    [projects]
  );

  const completionRate = useMemo(() => {
    if (projects.length === 0) return 0;
    const closed = projects.filter((p) => p.status === "CLOSED").length;
    return Math.round((closed / projects.length) * 100);
  }, [projects]);

  const openSnags = useMemo(
    () => projects.reduce((sum, p) => sum + (p._count?.snags || 0), 0),
    [projects]
  );

  const pendingPayments = useMemo(
    () => payments.filter((p) => p.status === "PENDING").length,
    [payments]
  );

  const blockedPayments = useMemo(
    () => payments.filter((p) => p.status === "BLOCKED"),
    [payments]
  );

  const totalRevenue = useMemo(
    () =>
      payments
        .filter((p) => p.status === "PAID")
        .reduce((sum, p) => sum + p.amount, 0),
    [payments]
  );

  const recentActiveProjects = useMemo(
    () => activeProjects.slice(0, 5),
    [activeProjects]
  );

  const insights = useMemo(() => {
    const alerts: {
      icon: React.ReactNode;
      message: string;
      href: string;
      severity: "red" | "amber" | "blue";
    }[] = [];

    blockedPayments.forEach((p) => {
      alerts.push({
        icon: <ShieldAlert className="h-4 w-4" />,
        message: `Blocked payment on ${p.project.name}${p.blockedReason ? `: ${p.blockedReason}` : ""}`,
        href: `/projects/${p.project.id}`,
        severity: "red",
      });
    });

    projects
      .filter((p) => p.progress > 20 && (p._count?.photos || 0) < 3 && p.status !== "CLOSED")
      .forEach((p) => {
        alerts.push({
          icon: <Camera className="h-4 w-4" />,
          message: `${p.name} is ${p.progress}% complete but has very few photos`,
          href: `/projects/${p.id}`,
          severity: "amber",
        });
      });

    projects
      .filter((p) => (p._count?.snags || 0) > 0 && p.status !== "CLOSED")
      .forEach((p) => {
        alerts.push({
          icon: <Bug className="h-4 w-4" />,
          message: `${p.name} has ${p._count.snags} open snag${p._count.snags > 1 ? "s" : ""} to resolve`,
          href: `/projects/${p.id}`,
          severity: "amber",
        });
      });

    return alerts.slice(0, 6);
  }, [projects, blockedPayments]);

  const recentNotifications = useMemo(
    () => notifications.slice(0, 5),
    [notifications]
  );

  const paymentSummary = useMemo(() => {
    const groups: Record<string, { count: number; total: number }> = {};
    for (const p of payments) {
      if (!groups[p.status]) groups[p.status] = { count: 0, total: 0 };
      groups[p.status].count++;
      groups[p.status].total += p.amount;
    }
    return groups;
  }, [payments]);

  const kpis = [
    {
      label: "Active Projects",
      value: activeProjects.length,
      icon: FolderKanban,
      color: "text-[#0f3f63]",
      bg: "bg-sky-50",
    },
    {
      label: "Completion Rate",
      value: `${completionRate}%`,
      icon: CheckCircle2,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
    },
    {
      label: "Open Snags",
      value: openSnags,
      icon: AlertTriangle,
      color: "text-amber-600",
      bg: "bg-amber-50",
    },
    {
      label: "Pending Payments",
      value: pendingPayments,
      icon: Clock,
      color: "text-orange-600",
      bg: "bg-orange-50",
    },
    {
      label: "Blocked Payments",
      value: blockedPayments.length,
      icon: ShieldAlert,
      color: blockedPayments.length > 0 ? "text-red-600" : "text-gray-500",
      bg: blockedPayments.length > 0 ? "bg-red-50" : "bg-gray-50",
      alert: blockedPayments.length > 0,
    },
    {
      label: "Total Revenue",
      value: formatCurrency(totalRevenue),
      icon: DollarSign,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
    },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="h-8 w-8 animate-spin text-[#0f3f63]" />
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-12">
      <div>
        <h1 className="text-2xl font-semibold text-gray-900 tracking-tight">
          {getGreeting()}
        </h1>
        <p className="mt-1 text-gray-500">
          Here&apos;s your operations overview.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-4">
        {kpis.map((kpi) => (
          <div
            key={kpi.label}
            className={cn(
              "rounded-xl border bg-white p-5 transition-shadow hover:shadow-md",
              kpi.alert ? "border-red-200" : "border-gray-100"
            )}
          >
            <div className={cn("inline-flex rounded-lg p-2", kpi.bg)}>
              <kpi.icon className={cn("h-5 w-5", kpi.color)} />
            </div>
            <p className="mt-3 text-2xl font-semibold text-gray-900 tracking-tight">
              {kpi.value}
            </p>
            <p className="mt-0.5 text-sm text-gray-500">{kpi.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">
              Active Projects
            </h2>
            <Link
              href="/projects"
              className="text-sm font-medium text-[#0f3f63] hover:text-[#0f3f63]/80 flex items-center gap-1"
            >
              View all <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {recentActiveProjects.length === 0 ? (
            <div className="rounded-xl border border-gray-100 bg-white p-8 text-center">
              <FolderKanban className="h-10 w-10 text-gray-300 mx-auto" />
              <p className="mt-3 text-gray-500">No active projects yet</p>
            </div>
          ) : (
            <div className="space-y-3">
              {recentActiveProjects.map((project) => (
                <Link
                  key={project.id}
                  href={`/projects/${project.id}`}
                  className="block rounded-xl border border-gray-100 bg-white p-5 transition-all hover:shadow-md hover:border-gray-200"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0 flex-1">
                      <h3 className="font-medium text-gray-900 truncate">
                        {project.name}
                      </h3>
                      <p className="mt-0.5 text-sm text-gray-500 truncate">
                        {project.address}
                      </p>
                    </div>
                    <span
                      className={cn(
                        "shrink-0 inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium",
                        getStatusBadgeStyle(project.status)
                      )}
                    >
                      {project.status.replace(/_/g, " ")}
                    </span>
                  </div>

                  <div className="mt-4">
                    <div className="flex items-center justify-between text-sm mb-1.5">
                      <span className="text-gray-500">Progress</span>
                      <span className="font-medium text-gray-700">
                        {project.progress}%
                      </span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-gray-100">
                      <div
                        className="h-1.5 rounded-full bg-[#0f3f63] transition-all"
                        style={{ width: `${project.progress}%` }}
                      />
                    </div>
                  </div>

                  {project.team && (
                    <div className="mt-3 flex items-center gap-2">
                      <div
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: project.team.color }}
                      />
                      <span className="text-xs text-gray-500">
                        {project.team.name}
                      </span>
                    </div>
                  )}
                </Link>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="rounded-xl border border-gray-100 bg-white p-6">
            <div className="flex items-center gap-2 mb-5">
              <div className="inline-flex rounded-lg bg-violet-50 p-2">
                <Sparkles className="h-4 w-4 text-violet-600" />
              </div>
              <h2 className="text-lg font-semibold text-gray-900">
                AI Insights
              </h2>
            </div>

            {insights.length === 0 ? (
              <div className="text-center py-6">
                <CheckCircle2 className="h-8 w-8 text-emerald-400 mx-auto" />
                <p className="mt-2 text-sm text-gray-500">
                  Everything looks good — no issues detected.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {insights.map((alert, i) => (
                  <Link
                    key={i}
                    href={alert.href}
                    className={cn(
                      "flex items-start gap-3 rounded-lg p-3 transition-colors",
                      alert.severity === "red"
                        ? "bg-red-50 hover:bg-red-100/80"
                        : alert.severity === "amber"
                          ? "bg-amber-50 hover:bg-amber-100/80"
                          : "bg-blue-50 hover:bg-blue-100/80"
                    )}
                  >
                    <div
                      className={cn(
                        "mt-0.5 shrink-0",
                        alert.severity === "red"
                          ? "text-red-500"
                          : alert.severity === "amber"
                            ? "text-amber-500"
                            : "text-blue-500"
                      )}
                    >
                      {alert.icon}
                    </div>
                    <p className="text-sm text-gray-700 leading-snug">
                      {alert.message}
                    </p>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-xl border border-gray-100 bg-white p-6">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-semibold text-gray-900">
                Recent Activity
              </h2>
              <span className="text-xs text-gray-400">
                {notifications.filter((n) => !n.isRead).length} unread
              </span>
            </div>

            {recentNotifications.length === 0 ? (
              <div className="text-center py-6">
                <Bell className="h-8 w-8 text-gray-300 mx-auto" />
                <p className="mt-2 text-sm text-gray-500">
                  No recent activity
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {recentNotifications.map((n) => (
                  <div key={n.id} className="flex items-start gap-3">
                    <div className="mt-0.5 shrink-0">
                      {getNotificationIcon(n.type)}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p
                        className={cn(
                          "text-sm leading-snug",
                          n.isRead ? "text-gray-500" : "text-gray-800 font-medium"
                        )}
                      >
                        {n.title}
                      </p>
                      <p className="text-xs text-gray-400 mt-0.5">
                        {formatRelative(n.createdAt)}
                      </p>
                    </div>
                    {n.actionUrl && (
                      <Link
                        href={n.actionUrl}
                        className="shrink-0 text-xs text-[#0f3f63] hover:underline mt-0.5"
                      >
                        View
                      </Link>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {Object.keys(paymentSummary).length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">
              Payment Overview
            </h2>
            <Link
              href="/payments"
              className="text-sm font-medium text-[#0f3f63] hover:text-[#0f3f63]/80 flex items-center gap-1"
            >
              View all <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {(["PENDING", "READY", "APPROVED", "PAID", "BLOCKED"] as const).map(
              (status) => {
                const data = paymentSummary[status];
                if (!data) return null;

                const statusStyles: Record<string, { bg: string; icon: string; border: string }> = {
                  PENDING: { bg: "bg-amber-50", icon: "text-amber-600", border: "border-amber-100" },
                  READY: { bg: "bg-cyan-50", icon: "text-cyan-600", border: "border-cyan-100" },
                  APPROVED: { bg: "bg-blue-50", icon: "text-blue-600", border: "border-blue-100" },
                  PAID: { bg: "bg-emerald-50", icon: "text-emerald-600", border: "border-emerald-100" },
                  BLOCKED: { bg: "bg-red-50", icon: "text-red-600", border: "border-red-100" },
                };

                const style = statusStyles[status];

                return (
                  <div
                    key={status}
                    className={cn(
                      "rounded-xl border bg-white p-5",
                      style.border
                    )}
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <div className={cn("inline-flex rounded-lg p-1.5", style.bg)}>
                        <BanknoteIcon className={cn("h-4 w-4", style.icon)} />
                      </div>
                      <span className="text-sm font-medium text-gray-600">
                        {status}
                      </span>
                    </div>
                    <p className="text-xl font-semibold text-gray-900">
                      {formatCurrency(data.total)}
                    </p>
                    <p className="text-sm text-gray-500 mt-0.5">
                      {data.count} payment{data.count !== 1 ? "s" : ""}
                    </p>
                  </div>
                );
              }
            )}
          </div>
        </div>
      )}
    </div>
  );
}
