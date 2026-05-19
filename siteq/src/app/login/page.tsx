import { Button } from "@/components/ui/button";
import { ROLES } from "@/lib/constants";
import Link from "next/link";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
      <div className="w-full max-w-md space-y-8 rounded-2xl border border-slate-100 bg-white p-8 shadow-sm">
        <div className="text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0f3f63] text-2xl font-bold text-white">
            S
          </div>
          <h1 className="mt-4 text-2xl font-semibold text-slate-900">Welcome to SITEQ</h1>
          <p className="mt-2 text-slate-500">Sign in to your company workspace</p>
        </div>

        <form className="space-y-4">
          <div>
            <label className="text-sm font-medium text-slate-700">Email</label>
            <input
              type="email"
              defaultValue="james@premierewi.co.uk"
              className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-[#0f3f63] focus:outline-none focus:ring-2 focus:ring-[#0f3f63]/20"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-slate-700">Password</label>
            <input
              type="password"
              defaultValue="••••••••"
              className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-[#0f3f63] focus:outline-none focus:ring-2 focus:ring-[#0f3f63]/20"
            />
          </div>
          <Link href="/owner" className="block">
            <Button className="w-full" size="lg">
              Sign in
            </Button>
          </Link>
        </form>

        <div className="border-t border-slate-100 pt-6">
          <p className="mb-3 text-center text-sm text-slate-500">Demo — jump in as</p>
          <div className="grid gap-2">
            {ROLES.map((role) => (
              <Link key={role.id} href={role.dashboardPath}>
                <Button variant="secondary" className="w-full justify-start" size="sm">
                  {role.label}
                </Button>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
