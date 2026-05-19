import { Card } from "../ui/card";
import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

interface StatCardProps {
  label: string;
  value: string | number;
  subtext?: string;
  icon: LucideIcon;
  variant?: "default" | "danger" | "success" | "warning";
}

const iconBg = {
  default: "bg-[#0f3f63]/10 text-[#0f3f63]",
  danger: "bg-red-50 text-red-600",
  success: "bg-emerald-50 text-emerald-600",
  warning: "bg-amber-50 text-amber-600",
};

export function StatCard({
  label,
  value,
  subtext,
  icon: Icon,
  variant = "default",
}: StatCardProps) {
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{label}</p>
          <p className="mt-1 text-2xl font-semibold text-slate-900">{value}</p>
          {subtext && <p className="mt-1 text-sm text-slate-500">{subtext}</p>}
        </div>
        <div
          className={cn("flex h-11 w-11 items-center justify-center rounded-xl", iconBg[variant])}
        >
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </Card>
  );
}
