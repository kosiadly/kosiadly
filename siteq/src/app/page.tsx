import { Button } from "@/components/ui/button";
import { BRAND } from "@/lib/constants";
import { ArrowRight, Camera, Shield, Zap } from "lucide-react";
import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-2">
          <div
            className="flex h-10 w-10 items-center justify-center rounded-xl text-lg font-bold text-white"
            style={{ backgroundColor: BRAND.primary }}
          >
            S
          </div>
          <span className="text-xl font-semibold text-slate-900">SITEQ</span>
        </div>
        <Link href="/login">
          <Button variant="secondary" size="sm">
            Sign in
          </Button>
        </Link>
      </header>

      <main className="mx-auto max-w-6xl px-6 pb-24 pt-12 sm:pt-20">
        <div className="mx-auto max-w-3xl text-center">
          <p
            className="inline-flex items-center rounded-full px-4 py-1.5 text-sm font-medium text-white"
            style={{ backgroundColor: BRAND.primary }}
          >
            No proof = no payment
          </p>
          <h1 className="mt-6 text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            The operating system for EWI & ICF contractors
          </h1>
          <p className="mt-6 text-lg text-slate-600 sm:text-xl">
            Central control, full evidence, faster payments, and complete project
            visibility — built specifically for external wall insulation and ICF
            construction.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/login">
              <Button size="lg" className="w-full sm:w-auto">
                Get started
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
            <Link href="/owner">
              <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                View demo
              </Button>
            </Link>
          </div>
        </div>

        <div className="mt-24 grid gap-6 sm:grid-cols-3">
          {[
            {
              icon: Camera,
              title: "Evidence-first",
              desc: "Photos, checklists, and approvals on every stage. Progress stays locked until proof is complete.",
            },
            {
              icon: Shield,
              title: "Payment control",
              desc: "Release payments only when stages are approved. Blockers surface instantly for office and owners.",
            },
            {
              icon: Zap,
              title: "Built for the field",
              desc: "Mobile-first for workers. One tap uploads with GPS and timestamps. No WhatsApp chaos.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-100 bg-white p-8 shadow-sm"
            >
              <item.icon className="h-8 w-8" style={{ color: BRAND.primary }} />
              <h3 className="mt-4 text-lg font-semibold text-slate-900">{item.title}</h3>
              <p className="mt-2 text-slate-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
