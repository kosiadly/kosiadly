"use client";

import { usePathname } from "next/navigation";
import { AlertPanel } from "./alert-panel";
import { MobileNav } from "./mobile-nav";
import { Sidebar } from "./sidebar";

interface AppShellProps {
  children: React.ReactNode;
  showAlerts?: boolean;
}

export function AppShell({ children, showAlerts }: AppShellProps) {
  const pathname = usePathname();
  const hideAlerts =
    showAlerts === false ||
    pathname.startsWith("/worker");

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />
      <div className="flex flex-1 flex-col lg:pl-0">
        <main className="flex-1 pb-24 lg:pb-8">
          <div className="mx-auto max-w-[1600px] px-4 py-6 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-8 xl:flex-row xl:gap-10">
              <div className="min-w-0 flex-1 space-y-8">{children}</div>
              {!hideAlerts && (
                <div className="w-full shrink-0 xl:w-80 xl:sticky xl:top-6 xl:self-start">
                  <AlertPanel />
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
      <MobileNav />
    </div>
  );
}
