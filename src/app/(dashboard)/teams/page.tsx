"use client";

import { useState, useEffect } from "react";
import {
  Users,
  Plus,
  ChevronDown,
  ChevronUp,
  Crown,
  Loader2,
  FolderKanban,
  UserPlus,
  Palette,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { USER_ROLES } from "@/lib/constants";

type TeamMember = {
  id: string;
  name: string;
  role: string;
};

type Team = {
  id: string;
  name: string;
  color: string;
  leaderId: string | null;
  _count: { members: number; projects: number };
  members: TeamMember[];
};

type User = {
  id: string;
  name: string;
  email: string;
  role: string;
  phone: string | null;
  avatarUrl: string | null;
  isActive: boolean;
  teamId: string | null;
  team: { id: string; name: string; color: string } | null;
};

const TEAM_COLORS = [
  "#0f3f63", "#1e6b45", "#b45309", "#9333ea",
  "#dc2626", "#0891b2", "#4f46e5", "#c026d3",
];

export default function TeamsPage() {
  const [teams, setTeams] = useState<Team[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedTeam, setExpandedTeam] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [formName, setFormName] = useState("");
  const [formColor, setFormColor] = useState(TEAM_COLORS[0]);
  const [formLeaderId, setFormLeaderId] = useState("");
  const [creating, setCreating] = useState(false);

  const reloadData = async () => {
    try {
      const [teamsRes, usersRes] = await Promise.all([
        fetch("/api/teams"),
        fetch("/api/users"),
      ]);
      if (teamsRes.ok) setTeams(await teamsRes.json());
      if (usersRes.ok) setUsers(await usersRes.json());
    } catch {
      // silently handle
    }
  };

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const [teamsRes, usersRes] = await Promise.all([
          fetch("/api/teams"),
          fetch("/api/users"),
        ]);
        if (cancelled) return;
        if (teamsRes.ok) setTeams(await teamsRes.json());
        if (usersRes.ok) setUsers(await usersRes.json());
      } catch {
        // silently handle
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => { cancelled = true; };
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim()) return;
    setCreating(true);
    try {
      const res = await fetch("/api/teams", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formName.trim(),
          color: formColor,
          leaderId: formLeaderId || undefined,
        }),
      });
      if (res.ok) {
        setFormName("");
        setFormColor(TEAM_COLORS[0]);
        setFormLeaderId("");
        setShowForm(false);
        await reloadData();
      }
    } catch {
      // silently handle
    } finally {
      setCreating(false);
    }
  };

  const unassignedWorkers = users.filter((u) => !u.teamId && u.isActive);
  const leaderName = (team: Team) => {
    if (!team.leaderId) return "No leader";
    const leader = users.find((u) => u.id === team.leaderId);
    return leader?.name ?? "Unknown";
  };

  const getRoleLabel = (role: string) =>
    USER_ROLES.find((r) => r.value === role)?.label ?? role;

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <Loader2 className="h-8 w-8 animate-spin text-[#0f3f63]" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Teams</h1>
          <p className="text-gray-500 mt-1">Manage your construction teams</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="inline-flex items-center gap-2 rounded-xl bg-[#0f3f63] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#0d3553] transition-colors"
        >
          <Plus className="h-4 w-4" />
          Create Team
        </button>
      </div>

      {showForm && (
        <div className="rounded-xl border border-gray-100 bg-white p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">New Team</h3>
          <form onSubmit={handleCreate} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Team Name
              </label>
              <input
                type="text"
                value={formName}
                onChange={(e) => setFormName(e.target.value)}
                placeholder="e.g. Alpha Crew"
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0f3f63]/50 focus:border-[#0f3f63]"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Palette className="h-4 w-4 inline mr-1" />
                Team Color
              </label>
              <div className="flex gap-2 flex-wrap">
                {TEAM_COLORS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setFormColor(c)}
                    className={cn(
                      "h-8 w-8 rounded-full transition-all",
                      formColor === c
                        ? "ring-2 ring-offset-2 ring-gray-400 scale-110"
                        : "hover:scale-105"
                    )}
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Team Leader
              </label>
              <select
                value={formLeaderId}
                onChange={(e) => setFormLeaderId(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0f3f63]/50 focus:border-[#0f3f63]"
              >
                <option value="">Select a leader...</option>
                {users
                  .filter((u) => u.isActive)
                  .map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.name} ({getRoleLabel(u.role)})
                    </option>
                  ))}
              </select>
            </div>
            <div className="flex gap-2 pt-2">
              <button
                type="submit"
                disabled={creating}
                className="inline-flex items-center gap-2 rounded-lg bg-[#0f3f63] px-4 py-2 text-sm font-medium text-white hover:bg-[#0d3553] disabled:opacity-50 transition-colors"
              >
                {creating && <Loader2 className="h-4 w-4 animate-spin" />}
                Create
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {teams.map((team) => {
          const isExpanded = expandedTeam === team.id;
          return (
            <div
              key={team.id}
              className="rounded-xl border border-gray-100 bg-white overflow-hidden"
            >
              <div className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div
                      className="h-10 w-10 rounded-lg flex items-center justify-center"
                      style={{ backgroundColor: team.color + "1a" }}
                    >
                      <Users
                        className="h-5 w-5"
                        style={{ color: team.color }}
                      />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {team.name}
                      </h3>
                      <div className="flex items-center gap-1 text-sm text-gray-500 mt-0.5">
                        <Crown className="h-3.5 w-3.5" />
                        {leaderName(team)}
                      </div>
                    </div>
                  </div>
                  <div
                    className="h-3 w-3 rounded-full flex-shrink-0 mt-1"
                    style={{ backgroundColor: team.color }}
                  />
                </div>

                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <span className="flex items-center gap-1.5">
                    <Users className="h-4 w-4 text-gray-400" />
                    {team._count.members} member
                    {team._count.members !== 1 ? "s" : ""}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <FolderKanban className="h-4 w-4 text-gray-400" />
                    {team._count.projects} project
                    {team._count.projects !== 1 ? "s" : ""}
                  </span>
                </div>
              </div>

              {team._count.members > 0 && (
                <button
                  onClick={() =>
                    setExpandedTeam(isExpanded ? null : team.id)
                  }
                  className="w-full flex items-center justify-center gap-1 py-2.5 text-xs font-medium text-gray-500 hover:text-gray-700 hover:bg-gray-50 border-t border-gray-100 transition-colors"
                >
                  {isExpanded ? (
                    <>
                      <ChevronUp className="h-3.5 w-3.5" />
                      Hide Members
                    </>
                  ) : (
                    <>
                      <ChevronDown className="h-3.5 w-3.5" />
                      View Members
                    </>
                  )}
                </button>
              )}

              {isExpanded && (
                <div className="border-t border-gray-100 bg-gray-50/50 p-4 space-y-2">
                  {team.members.map((member) => (
                    <div
                      key={member.id}
                      className="flex items-center justify-between py-1.5"
                    >
                      <span className="text-sm text-gray-800">
                        {member.name}
                      </span>
                      <span className="inline-flex rounded-full bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-600">
                        {getRoleLabel(member.role)}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {teams.length === 0 && (
        <div className="rounded-xl border border-gray-100 bg-white p-12 text-center">
          <Users className="h-12 w-12 text-gray-300 mx-auto mb-3" />
          <h3 className="text-lg font-semibold text-gray-900 mb-1">
            No teams yet
          </h3>
          <p className="text-sm text-gray-500">
            Create your first team to start organizing your workforce.
          </p>
        </div>
      )}

      {unassignedWorkers.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <UserPlus className="h-5 w-5 text-gray-400" />
            Unassigned Workers
            <span className="text-sm font-normal text-gray-500">
              ({unassignedWorkers.length})
            </span>
          </h2>
          <div className="rounded-xl border border-gray-100 bg-white divide-y divide-gray-100">
            {unassignedWorkers.map((user) => (
              <div
                key={user.id}
                className="flex items-center justify-between px-5 py-3.5"
              >
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-full bg-gray-100 flex items-center justify-center text-xs font-medium text-gray-600">
                    {user.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .toUpperCase()
                      .slice(0, 2)}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      {user.name}
                    </p>
                    <p className="text-xs text-gray-500">{user.email}</p>
                  </div>
                </div>
                <span className="inline-flex rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-600">
                  {getRoleLabel(user.role)}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
