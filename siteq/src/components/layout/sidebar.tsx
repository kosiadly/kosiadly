"use client";

import { NAV_ITEMS, ROLES } from "@/lib/constants";
import { cn } from "@/lib/utils";
import {
  AlertTriangle,
  BarChart3,
  Calendar,
  CreditCard,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  Search,
  Settings,
  Users,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRole } from "@/context/role-context";

const iconMap = {
  LayoutDashboard,
  FolderKanban,
  AlertTriangle,
  CreditCard,
  Users,
  Calendar,
  BarChart3,
};

export function Sidebar() {
  const pathname = usePathname();
  const { user, role, setRole } = useRole();

  const dashboardHref = ROLES.find((r) => r.id === role)?.dashboardPath ?? "/dashboard";

  return (
    <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:border-r lg:border-slate-100 lg:bg-white">
      <div className="flex h-16 items-center gap-2 border-b border-slate-100 px-6">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0f3f63] text-sm font-bold text-white">
          S
        </div>
        <div>
          <p className="font-semibold text-slate-900">SITEQ</p>
          <p className="text-xs text-slate-500">Evidence-first OS</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1 p-4">
        {NAV_ITEMS.map((item) => {
          const Icon = iconMap[item.icon as keyof typeof iconMap];
          const href = item.href === "/dashboard" ? dashboardHref : item.href;
          const active = pathname === href || pathname.startsWith(href + "/");

          return (
            <Link
              key={item.href}
              href={href}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                active
                  ? "bg-[#0f3f63] text-white"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              )}
            >
              <Icon className="h-5 w-5 shrink-0" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-slate-100 p-4 space-y-3">
        <Link
          href="/search"
          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
        >
          <Search className="h-5 w-5" />
          Search
        </Link>
        <Link
          href="/settings"
          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
        >
          <Settings className="h-5 w-5" />
          Settings
        </Link>

        <div className="rounded-xl bg-slate-50 p-3">
          <p className="text-xs font-medium text-slate-500 mb-2">Demo role</p>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value as typeof role)}
            className="w-full rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-sm"
          >
            {ROLES.map((r) => (
              <option key={r.id} value={r.id}>
                {r.label}
              </option>
            ))}
          </select>
          <p className="mt-2 text-xs text-slate-600 truncate">{user.name}</p>
        </div>

        <Link
          href="/login"
          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-slate-500 hover:text-slate-700"
        >
          <LogOut className="h-5 w-5" />
          Sign out
        </Link>
      </div>
    </aside>
  );
}
