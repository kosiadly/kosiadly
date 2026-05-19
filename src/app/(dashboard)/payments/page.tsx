"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  CreditCard,
  Loader2,
  Filter,
  AlertTriangle,
  ShieldAlert,
  CheckCircle2,
  Clock,
  Banknote,
  FileText,
  Calendar,
  Ban,
} from "lucide-react";
import { cn, formatCurrency, formatDate, getPaymentStatusColor } from "@/lib/utils";
import type { PaymentType } from "@/lib/types";

const PAYMENT_STATUSES = [
  { value: "All", label: "All" },
  { value: "PENDING", label: "Pending" },
  { value: "READY", label: "Ready" },
  { value: "APPROVED", label: "Approved" },
  { value: "PAID", label: "Paid" },
  { value: "BLOCKED", label: "Blocked" },
];

export default function PaymentsPage() {
  const [payments, setPayments] = useState<PaymentType[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("All");

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const res = await fetch("/api/payments");
        if (res.ok && !cancelled) setPayments(await res.json());
      } catch {
        // silently handle
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => { cancelled = true; };
  }, []);

  const filtered = payments.filter(
    (p) => statusFilter === "All" || p.status === statusFilter
  );

  const blockedPayments = payments.filter((p) => p.status === "BLOCKED");
  const readyPayments = payments.filter((p) => p.status === "READY");
  const outstanding = payments
    .filter((p) => p.status !== "PAID")
    .reduce((sum, p) => sum + p.amount, 0);
  const oneMonthAgo = new Date();
  oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1);
  const paidThisMonth = payments
    .filter((p) => p.paidAt && new Date(p.paidAt) >= oneMonthAgo)
    .reduce((sum, p) => sum + p.amount, 0);

  const kpis = [
    {
      label: "Total Outstanding",
      value: formatCurrency(outstanding),
      icon: Banknote,
      color: "text-amber-600",
    },
    {
      label: "Ready to Pay",
      value: readyPayments.length.toString(),
      icon: CheckCircle2,
      color: "text-cyan-600",
    },
    {
      label: "Blocked Payments",
      value: blockedPayments.length.toString(),
      icon: Ban,
      color: "text-red-600",
    },
    {
      label: "Paid This Month",
      value: formatCurrency(paidThisMonth),
      icon: CreditCard,
      color: "text-emerald-600",
    },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <Loader2 className="h-8 w-8 animate-spin text-[#0f3f63]" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Payments</h1>
        <p className="text-gray-500 mt-1">Track invoices and payment status</p>
      </div>

      {blockedPayments.length > 0 && (
        <div className="rounded-xl bg-red-50 border border-red-200 p-4 flex items-start gap-3">
          <ShieldAlert className="h-6 w-6 text-red-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-bold text-red-800 text-lg">
              NO PROOF = NO PAYMENT
            </p>
            <p className="text-sm text-red-700 mt-0.5">
              {blockedPayments.length} payment
              {blockedPayments.length !== 1 ? "s are" : " is"} currently blocked.
              Resolve missing evidence and unapproved stages to release funds.
            </p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-xl border border-gray-100 bg-white p-5"
          >
            <div className="flex items-center gap-3 mb-2">
              <kpi.icon className={cn("h-5 w-5", kpi.color)} />
              <span className="text-sm text-gray-500">{kpi.label}</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">{kpi.value}</p>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-2">
        <Filter className="h-4 w-4 text-gray-400" />
        <span className="text-sm font-medium text-gray-600">Status:</span>
        <div className="flex flex-wrap gap-1.5">
          {PAYMENT_STATUSES.map((s) => (
            <button
              key={s.value}
              onClick={() => setStatusFilter(s.value)}
              className={cn(
                "rounded-full px-3 py-1 text-xs font-medium transition-colors",
                statusFilter === s.value
                  ? "bg-[#0f3f63] text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              )}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-gray-100 bg-white p-12 text-center">
          <CreditCard className="h-12 w-12 text-gray-300 mx-auto mb-3" />
          <h3 className="text-lg font-semibold text-gray-900 mb-1">
            No payments found
          </h3>
          <p className="text-sm text-gray-500">
            {payments.length > 0
              ? "Try adjusting your filters."
              : "No payments have been requested yet."}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((payment) => (
            <div
              key={payment.id}
              className={cn(
                "rounded-xl border bg-white p-5 transition-shadow hover:shadow-sm",
                payment.status === "BLOCKED"
                  ? "border-red-200"
                  : "border-gray-100"
              )}
            >
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    {payment.project && (
                      <Link
                        href={`/projects/${payment.project.id}`}
                        className="font-semibold text-gray-900 hover:text-[#0f3f63] transition-colors"
                      >
                        {payment.project.name}
                      </Link>
                    )}
                    <span
                      className={cn(
                        "inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium",
                        getPaymentStatusColor(payment.status)
                      )}
                    >
                      {payment.status}
                    </span>
                  </div>
                  {payment.project && (
                    <p className="text-sm text-gray-500 mb-2">
                      {payment.project.address}
                    </p>
                  )}
                  {payment.description && (
                    <p className="text-sm text-gray-600">{payment.description}</p>
                  )}

                  {payment.status === "BLOCKED" && payment.blockedReason && (
                    <div className="mt-3 flex items-start gap-2 rounded-lg bg-red-50 border border-red-100 p-3">
                      <AlertTriangle className="h-4 w-4 text-red-600 flex-shrink-0 mt-0.5" />
                      <p className="text-sm font-medium text-red-800">
                        {payment.blockedReason}
                      </p>
                    </div>
                  )}
                </div>

                <div className="flex flex-col items-end gap-2 shrink-0">
                  <p className="text-xl font-bold text-gray-900">
                    {formatCurrency(payment.amount)}
                  </p>
                  {payment.invoiceRef && (
                    <span className="flex items-center gap-1 text-xs text-gray-500">
                      <FileText className="h-3.5 w-3.5" />
                      {payment.invoiceRef}
                    </span>
                  )}
                  <div className="flex flex-col items-end gap-0.5 text-xs text-gray-500">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      Requested {formatDate(payment.requestedAt)}
                    </span>
                    {payment.approvedAt && (
                      <span className="flex items-center gap-1">
                        <CheckCircle2 className="h-3.5 w-3.5 text-blue-500" />
                        Approved {formatDate(payment.approvedAt)}
                      </span>
                    )}
                    {payment.paidAt && (
                      <span className="flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5 text-emerald-500" />
                        Paid {formatDate(payment.paidAt)}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
