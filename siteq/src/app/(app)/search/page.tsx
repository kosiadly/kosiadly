"use client";

import { PageHeader } from "@/components/layout/page-header";
import { Card } from "@/components/ui/card";
import { demoProjects, demoSnags, demoUsers } from "@/lib/mock-data";
import { Search } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function SearchPage() {
  const [query, setQuery] = useState("");

  const q = query.toLowerCase();
  const projects = demoProjects.filter(
    (p) => p.address.toLowerCase().includes(q) || p.type.includes(q)
  );
  const snags = demoSnags.filter(
    (s) => s.title.toLowerCase().includes(q) || s.description.toLowerCase().includes(q)
  );
  const workers = demoUsers.filter(
    (u) => u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q)
  );

  const hasResults = query.length > 0;

  return (
    <>
      <PageHeader
        title="Search"
        description="Find projects, workers, snags, and addresses instantly."
      />

      <div className="relative">
        <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
        <input
          type="search"
          placeholder="Search projects, addresses, snags, workers..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full rounded-2xl border border-slate-200 bg-white py-4 pl-12 pr-4 text-base shadow-sm focus:border-[#0f3f63] focus:outline-none focus:ring-2 focus:ring-[#0f3f63]/20"
          autoFocus
        />
      </div>

      {hasResults && (
        <div className="space-y-6">
          {projects.length > 0 && (
            <section>
              <h2 className="mb-2 text-sm font-semibold text-slate-500 uppercase tracking-wide">
                Projects
              </h2>
              {projects.map((p) => (
                <Link key={p.id} href={`/projects/${p.id}`}>
                  <Card className="mb-2 p-4 hover:shadow-md transition-shadow">
                    <p className="font-medium">{p.address}</p>
                    <p className="text-sm text-slate-500 capitalize">{p.type}</p>
                  </Card>
                </Link>
              ))}
            </section>
          )}
          {snags.length > 0 && (
            <section>
              <h2 className="mb-2 text-sm font-semibold text-slate-500 uppercase tracking-wide">
                Snags
              </h2>
              {snags.map((s) => (
                <Card key={s.id} className="mb-2 p-4">
                  <p className="font-medium">{s.title}</p>
                </Card>
              ))}
            </section>
          )}
          {workers.length > 0 && (
            <section>
              <h2 className="mb-2 text-sm font-semibold text-slate-500 uppercase tracking-wide">
                People
              </h2>
              {workers.map((w) => (
                <Card key={w.id} className="mb-2 p-4">
                  <p className="font-medium">{w.name}</p>
                  <p className="text-sm text-slate-500 capitalize">{w.role.replace("_", " ")}</p>
                </Card>
              ))}
            </section>
          )}
          {projects.length === 0 && snags.length === 0 && workers.length === 0 && (
            <p className="text-center text-slate-500 py-8">No results for &ldquo;{query}&rdquo;</p>
          )}
        </div>
      )}
    </>
  );
}
