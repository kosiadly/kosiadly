"use client";

import { ROLES } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { Camera, FolderKanban, Home, Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRole } from "@/context/role-context";
import { useState } from "react";

export function MobileNav() {
  const pathname = usePathname();
  const { role } = useRole();
  const [open, setOpen] = useState(false);
  const dashboardHref = ROLES.find((r) => r.id === role)?.dashboardPath ?? "/dashboard";

  const items =
    role === "worker"
      ? [
          { href: "/worker", label: "Today", icon: Home },
          { href: "/worker/upload", label: "Upload", icon: Camera },
        ]
      : [
          { href: dashboardHref, label: "Home", icon: Home },
          { href: "/projects", label: "Projects", icon: FolderKanban },
          { href: "/worker/upload", label: "Upload", icon: Camera },
        ];

  return (
    <>
      <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-slate-100 bg-white px-2 pb-safe lg:hidden">
        <ul className="flex items-center justify-around py-2">
          {items.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "flex flex-col items-center gap-0.5 rounded-xl px-4 py-2 text-xs font-medium",
                    active ? "text-[#0f3f63]" : "text-slate-500"
                  )}
                >
                  <Icon className={cn("h-6 w-6", item.label === "Upload" && "h-7 w-7")} />
                  {item.label}
                </Link>
              </li>
            );
          })}
          <li>
            <button
              type="button"
              onClick={() => setOpen(!open)}
              className="flex flex-col items-center gap-0.5 rounded-xl px-4 py-2 text-xs font-medium text-slate-500"
            >
              <Menu className="h-6 w-6" />
              More
            </button>
          </li>
        </ul>
      </nav>

      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setOpen(false)}
        >
          <div
            className="absolute bottom-16 left-4 right-4 rounded-2xl bg-white p-4 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="mb-3 text-sm font-semibold text-slate-900">Quick links</p>
            <div className="grid grid-cols-2 gap-2">
              {["/snags", "/payments", "/teams", "/calendar", "/search", "/reports"].map(
                (href) => (
                  <Link
                    key={href}
                    href={href}
                    onClick={() => setOpen(false)}
                    className="rounded-xl bg-slate-50 px-3 py-3 text-sm font-medium text-slate-700 capitalize"
                  >
                    {href.slice(1)}
                  </Link>
                )
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
