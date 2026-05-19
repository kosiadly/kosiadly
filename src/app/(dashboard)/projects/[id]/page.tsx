"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  Camera,
  AlertTriangle,
  Users,
  UserCircle,
  Calendar,
  CheckCircle2,
  XCircle,
  Lock,
  ChevronDown,
  ChevronRight,
  Upload,
  ShieldAlert,
  Plus,
  X,
  Eye,
  Clock,
  MapPin,
  DollarSign,
  Mail,
  Phone,
  FileText,
  Loader2,
} from "lucide-react";
import {
  cn,
  formatCurrency,
  formatDate,
  getStageColor,
  getPriorityColor,
  getSeverityColor,
} from "@/lib/utils";
import { PROJECT_STAGES } from "@/lib/constants";
import {
  ProjectWithRelations,
  StageWithRelations,
  PhotoType,
  SnagType,
} from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

export default function ProjectDetailPage() {
  const params = useParams();
  const router = useRouter();
  const projectId = params.id as string;

  const [project, setProject] = useState<ProjectWithRelations | null>(null);
  const [stages, setStages] = useState<StageWithRelations[]>([]);
  const [photos, setPhotos] = useState<PhotoType[]>([]);
  const [snags, setSnags] = useState<SnagType[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");
  const [expandedStage, setExpandedStage] = useState<string | null>(null);
  const [photoFilter, setPhotoFilter] = useState("");
  const [lightboxPhoto, setLightboxPhoto] = useState<PhotoType | null>(null);
  const [expandedSnag, setExpandedSnag] = useState<string | null>(null);
  const [showSnagDialog, setShowSnagDialog] = useState(false);
  const [creatingSnag, setCreatingSnag] = useState(false);
  const [togglingItems, setTogglingItems] = useState<Set<string>>(new Set());
  const [submittingStage, setSubmittingStage] = useState<string | null>(null);
  const [snagForm, setSnagForm] = useState({
    title: "",
    description: "",
    severity: "MEDIUM",
    location: "",
    deadline: "",
  });

  const reloadStages = async () => {
    try {
      const res = await fetch(`/api/projects/${projectId}/stages`);
      if (res.ok) setStages(await res.json());
    } catch {
      /* silent */
    }
  };

  const reloadProject = async () => {
    try {
      const res = await fetch(`/api/projects/${projectId}`);
      if (res.ok) setProject(await res.json());
    } catch {
      /* silent */
    }
  };

  const reloadPhotos = async () => {
    try {
      const res = await fetch(`/api/projects/${projectId}/photos`);
      if (res.ok) setPhotos(await res.json());
    } catch {
      /* silent */
    }
  };

  const reloadSnags = async () => {
    try {
      const res = await fetch(`/api/projects/${projectId}/snags`);
      if (res.ok) setSnags(await res.json());
    } catch {
      /* silent */
    }
  };

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const [projRes, stagesRes, photosRes, snagsRes] = await Promise.all([
          fetch(`/api/projects/${projectId}`),
          fetch(`/api/projects/${projectId}/stages`),
          fetch(`/api/projects/${projectId}/photos`),
          fetch(`/api/projects/${projectId}/snags`),
        ]);
        if (cancelled) return;
        if (projRes.ok) setProject(await projRes.json());
        if (stagesRes.ok) setStages(await stagesRes.json());
        if (photosRes.ok) setPhotos(await photosRes.json());
        if (snagsRes.ok) setSnags(await snagsRes.json());
      } catch {
        /* silent */
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => { cancelled = true; };
  }, [projectId]);

  const toggleChecklist = async (stageId: string, itemId: string) => {
    setTogglingItems((prev) => new Set(prev).add(itemId));
    try {
      const res = await fetch(
        `/api/projects/${projectId}/stages/${stageId}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "toggle_checklist", itemId }),
        }
      );
      if (res.ok) {
        await reloadStages();
      }
    } catch {
      /* silent */
    } finally {
      setTogglingItems((prev) => {
        const next = new Set(prev);
        next.delete(itemId);
        return next;
      });
    }
  };

  const submitForApproval = async (stageId: string) => {
    setSubmittingStage(stageId);
    try {
      const res = await fetch(
        `/api/projects/${projectId}/stages/${stageId}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "submit_approval" }),
        }
      );
      if (res.ok) {
        await Promise.all([reloadProject(), reloadStages()]);
      }
    } catch {
      /* silent */
    } finally {
      setSubmittingStage(null);
    }
  };

  const approveStage = async (stageId: string) => {
    setSubmittingStage(stageId);
    try {
      const res = await fetch(
        `/api/projects/${projectId}/stages/${stageId}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "approve" }),
        }
      );
      if (res.ok) {
        await Promise.all([reloadProject(), reloadStages()]);
      }
    } catch {
      /* silent */
    } finally {
      setSubmittingStage(null);
    }
  };

  const rejectStage = async (stageId: string) => {
    const reason = prompt("Rejection reason:");
    if (reason === null) return;
    setSubmittingStage(stageId);
    try {
      const res = await fetch(
        `/api/projects/${projectId}/stages/${stageId}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "reject", rejectionReason: reason }),
        }
      );
      if (res.ok) {
        await Promise.all([reloadProject(), reloadStages()]);
      }
    } catch {
      /* silent */
    } finally {
      setSubmittingStage(null);
    }
  };

  const handleUploadPhoto = async (stageId?: string) => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*";
    input.onchange = async (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file) return;

      const url = URL.createObjectURL(file);
      try {
        await fetch(`/api/projects/${projectId}/photos`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            url,
            fileName: file.name,
            category: "GENERAL",
            stageId: stageId || undefined,
          }),
        });
        await Promise.all([reloadPhotos(), reloadStages()]);
      } catch {
        /* silent */
      }
    };
    input.click();
  };

  const handleCreateSnag = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!snagForm.title) return;
    setCreatingSnag(true);
    try {
      const res = await fetch(`/api/projects/${projectId}/snags`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...snagForm,
          deadline: snagForm.deadline || null,
        }),
      });
      if (res.ok) {
        setShowSnagDialog(false);
        setSnagForm({
          title: "",
          description: "",
          severity: "MEDIUM",
          location: "",
          deadline: "",
        });
        await reloadSnags();
      }
    } catch {
      /* silent */
    } finally {
      setCreatingSnag(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-[#0f3f63]" />
      </div>
    );
  }

  if (!project) {
    return (
      <div className="flex h-96 flex-col items-center justify-center gap-4">
        <p className="text-gray-500">Project not found.</p>
        <Button variant="outline" onClick={() => router.push("/projects")}>
          <ArrowLeft className="h-4 w-4" />
          Back to Projects
        </Button>
      </div>
    );
  }

  const openSnags = snags.filter(
    (s) => s.status !== "CLOSED"
  );
  const recentPhotos = photos.slice(0, 4);
  const filteredPhotos = photoFilter
    ? photos.filter((p) => p.category === photoFilter)
    : photos;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <Link
          href="/projects"
          className="mb-4 inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-[#0f3f63] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Projects
        </Link>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-2">
            <h1 className="text-2xl font-bold text-gray-900">
              {project.name}
            </h1>
            <p className="text-sm text-gray-500">{project.address}</p>
            <div className="flex flex-wrap items-center gap-2">
              <Badge className={cn("text-xs", getStageColor(project.status))}>
                {project.status.replace(/_/g, " ")}
              </Badge>
              <Badge
                className={cn("text-xs", getPriorityColor(project.priority))}
              >
                {project.priority}
              </Badge>
            </div>
          </div>

          <div className="flex flex-col items-end gap-2">
            <div className="w-48 space-y-1">
              <div className="flex items-center justify-between text-xs text-gray-500">
                <span>Progress</span>
                <span className="font-semibold text-gray-900">
                  {project.progress}%
                </span>
              </div>
              <Progress value={project.progress} className="h-2" />
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-gray-500">
          {project.team && (
            <span className="flex items-center gap-1.5">
              <Users className="h-4 w-4" />
              {project.team.name}
            </span>
          )}
          {project.manager && (
            <span className="flex items-center gap-1.5">
              <UserCircle className="h-4 w-4" />
              {project.manager.name}
            </span>
          )}
          {project.startDate && (
            <span className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4" />
              Started {formatDate(project.startDate)}
            </span>
          )}
          {project.targetEndDate && (
            <span className="flex items-center gap-1.5">
              <Clock className="h-4 w-4" />
              Due {formatDate(project.targetEndDate)}
            </span>
          )}
        </div>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="w-full justify-start overflow-x-auto">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="stages">Stages</TabsTrigger>
          <TabsTrigger value="photos">
            Photos ({photos.length})
          </TabsTrigger>
          <TabsTrigger value="snags">
            Snags ({snags.length})
          </TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Project Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                {project.clientName && (
                  <div className="flex items-start gap-2">
                    <UserCircle className="mt-0.5 h-4 w-4 text-gray-400" />
                    <div>
                      <p className="font-medium text-gray-900">
                        {project.clientName}
                      </p>
                      {project.clientEmail && (
                        <p className="flex items-center gap-1 text-gray-500">
                          <Mail className="h-3 w-3" />
                          {project.clientEmail}
                        </p>
                      )}
                      {project.clientPhone && (
                        <p className="flex items-center gap-1 text-gray-500">
                          <Phone className="h-3 w-3" />
                          {project.clientPhone}
                        </p>
                      )}
                    </div>
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-gray-400" />
                  <span className="text-gray-700">
                    {project.address}
                    {project.city && `, ${project.city}`}
                    {project.postcode && ` ${project.postcode}`}
                  </span>
                </div>
                {project.budget != null && (
                  <div className="flex items-center gap-2">
                    <DollarSign className="h-4 w-4 text-gray-400" />
                    <span className="text-gray-700">
                      Budget: {formatCurrency(project.budget)}
                    </span>
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <FileText className="h-4 w-4 text-gray-400" />
                  <span className="text-gray-700">
                    Type: {project.projectType}
                  </span>
                </div>
                {project.startDate && (
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-gray-400" />
                    <span className="text-gray-700">
                      Start: {formatDate(project.startDate)}
                    </span>
                  </div>
                )}
                {project.targetEndDate && (
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-gray-400" />
                    <span className="text-gray-700">
                      Target: {formatDate(project.targetEndDate)}
                    </span>
                  </div>
                )}
                {project.notes && (
                  <p className="rounded-lg bg-gray-50 p-3 text-gray-600">
                    {project.notes}
                  </p>
                )}
              </CardContent>
            </Card>

            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Progress Summary</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <p className="text-2xl font-bold text-emerald-600">
                        {stages.filter((s) => s.status === "APPROVED").length}
                      </p>
                      <p className="text-xs text-gray-500">Approved</p>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-blue-600">
                        {
                          stages.filter(
                            (s) =>
                              s.status === "ACTIVE" ||
                              s.status === "IN_PROGRESS"
                          ).length
                        }
                      </p>
                      <p className="text-xs text-gray-500">Active</p>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-gray-400">
                        {stages.filter((s) => s.status === "LOCKED").length}
                      </p>
                      <p className="text-xs text-gray-500">Locked</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex-row items-center justify-between space-y-0">
                  <CardTitle className="text-base">Recent Photos</CardTitle>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setActiveTab("photos")}
                  >
                    View All
                  </Button>
                </CardHeader>
                <CardContent>
                  {recentPhotos.length === 0 ? (
                    <p className="py-4 text-center text-sm text-gray-400">
                      No photos yet
                    </p>
                  ) : (
                    <div className="grid grid-cols-2 gap-2">
                      {recentPhotos.map((photo) => (
                        <button
                          key={photo.id}
                          onClick={() => setLightboxPhoto(photo)}
                          className="group relative aspect-square overflow-hidden rounded-lg bg-gray-100"
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={photo.thumbnailUrl || photo.url}
                            alt={photo.caption || photo.fileName}
                            className="h-full w-full object-cover transition-transform group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-black/0 transition-colors group-hover:bg-black/20" />
                        </button>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>

          {openSnags.length > 0 && (
            <Card>
              <CardHeader className="flex-row items-center justify-between space-y-0">
                <CardTitle className="text-base">
                  Open Snags ({openSnags.length})
                </CardTitle>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setActiveTab("snags")}
                >
                  View All
                </Button>
              </CardHeader>
              <CardContent>
                <div className="divide-y divide-gray-100">
                  {openSnags.slice(0, 5).map((snag) => (
                    <div
                      key={snag.id}
                      className="flex items-center justify-between py-3 first:pt-0 last:pb-0"
                    >
                      <div className="min-w-0">
                        <p className="truncate font-medium text-gray-900">
                          {snag.title}
                        </p>
                        <p className="text-xs text-gray-500">
                          {snag.assignedTo?.name || "Unassigned"}
                          {snag.deadline && ` · Due ${formatDate(snag.deadline)}`}
                        </p>
                      </div>
                      <Badge
                        className={cn(
                          "ml-2 shrink-0 text-[11px]",
                          getSeverityColor(snag.severity)
                        )}
                      >
                        {snag.severity}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* Stages Tab */}
        <TabsContent value="stages" className="space-y-1">
          <div className="relative">
            {stages.map((stage, idx) => {
              const stageDef = PROJECT_STAGES.find(
                (s) => s.name === stage.stageName
              );
              const isExpanded = expandedStage === stage.id;
              const isActive =
                stage.status === "ACTIVE" || stage.status === "IN_PROGRESS";
              const isApproved = stage.status === "APPROVED";
              const isLocked = stage.status === "LOCKED";
              const isAwaiting = stage.status === "AWAITING_APPROVAL";
              const isRejected = stage.status === "REJECTED";

              const completedItems =
                stage.checklist?.filter((c) => c.isCompleted).length ?? 0;
              const totalItems = stage.checklist?.length ?? 0;
              const photoCount = stage._count?.photos ?? 0;
              const allChecklistDone =
                totalItems > 0 && completedItems === totalItems;
              const canSubmit = allChecklistDone && photoCount > 0;

              const stagePhotos = photos.filter(
                (p) =>
                  p.category === stage.stageName ||
                  photos.some(
                    (ph) =>
                      ph.id === p.id &&
                      (p as PhotoType & { stageId?: string }).stageId ===
                        stage.id
                  )
              );

              return (
                <div key={stage.id} className="relative flex gap-4">
                  {/* Timeline line */}
                  <div className="flex w-8 shrink-0 flex-col items-center">
                    <div
                      className={cn(
                        "flex h-8 w-8 items-center justify-center rounded-full border-2 transition-colors",
                        isApproved &&
                          "border-emerald-500 bg-emerald-50 text-emerald-600",
                        isActive &&
                          "border-[#0f3f63] bg-[#0f3f63]/10 text-[#0f3f63]",
                        isAwaiting &&
                          "border-amber-500 bg-amber-50 text-amber-600",
                        isRejected &&
                          "border-red-500 bg-red-50 text-red-600",
                        isLocked &&
                          "border-gray-200 bg-gray-50 text-gray-400"
                      )}
                    >
                      {isApproved ? (
                        <CheckCircle2 className="h-4 w-4" />
                      ) : isLocked ? (
                        <Lock className="h-3.5 w-3.5" />
                      ) : isRejected ? (
                        <XCircle className="h-4 w-4" />
                      ) : (
                        <span className="text-xs font-bold">
                          {stage.stageOrder + 1}
                        </span>
                      )}
                    </div>
                    {idx < stages.length - 1 && (
                      <div
                        className={cn(
                          "w-0.5 flex-1",
                          isApproved ? "bg-emerald-300" : "bg-gray-200"
                        )}
                      />
                    )}
                  </div>

                  {/* Stage content */}
                  <div
                    className={cn(
                      "mb-3 flex-1 rounded-xl border transition-colors",
                      isActive && "border-[#0f3f63]/30 bg-[#0f3f63]/[0.02]",
                      isApproved && "border-emerald-200 bg-emerald-50/30",
                      isAwaiting && "border-amber-200 bg-amber-50/20",
                      isRejected && "border-red-200 bg-red-50/20",
                      isLocked && "border-gray-100 bg-gray-50/50 opacity-60"
                    )}
                  >
                    <button
                      onClick={() =>
                        !isLocked &&
                        setExpandedStage(isExpanded ? null : stage.id)
                      }
                      disabled={isLocked}
                      className="flex w-full items-center justify-between p-4 text-left"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <h3
                            className={cn(
                              "font-semibold",
                              isLocked ? "text-gray-400" : "text-gray-900"
                            )}
                          >
                            {stageDef?.label || stage.stageName}
                          </h3>
                          <Badge
                            className={cn(
                              "text-[11px]",
                              getStageColor(stage.status)
                            )}
                          >
                            {stage.status.replace(/_/g, " ")}
                          </Badge>
                        </div>
                        <div className="mt-1 flex items-center gap-3 text-xs text-gray-500">
                          <span>
                            Checklist: {completedItems}/{totalItems}
                          </span>
                          <span className="flex items-center gap-1">
                            <Camera className="h-3 w-3" />
                            {photoCount}
                          </span>
                        </div>
                      </div>
                      {!isLocked &&
                        (isExpanded ? (
                          <ChevronDown className="h-5 w-5 text-gray-400" />
                        ) : (
                          <ChevronRight className="h-5 w-5 text-gray-400" />
                        ))}
                    </button>

                    {isExpanded && !isLocked && (
                      <div className="border-t border-gray-100 p-4 space-y-4">
                        {/* Warning banner */}
                        {(!allChecklistDone || photoCount === 0) &&
                          !isApproved && (
                            <div className="flex items-center gap-2 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
                              <ShieldAlert className="h-5 w-5 shrink-0" />
                              <span className="font-semibold">
                                NO PROOF = NO PAYMENT
                              </span>
                              <span className="text-amber-600">
                                — Complete all checklist items and upload photos
                                before submitting.
                              </span>
                            </div>
                          )}

                        {/* Checklist */}
                        <div className="space-y-2">
                          <h4 className="text-sm font-medium text-gray-700">
                            Checklist
                          </h4>
                          <div className="space-y-1.5">
                            {stage.checklist?.map((item) => (
                              <label
                                key={item.id}
                                className={cn(
                                  "flex cursor-pointer items-center gap-3 rounded-lg p-2 transition-colors hover:bg-gray-50",
                                  togglingItems.has(item.id) && "opacity-50"
                                )}
                              >
                                <Checkbox
                                  checked={item.isCompleted}
                                  disabled={
                                    togglingItems.has(item.id) || isApproved
                                  }
                                  onCheckedChange={() =>
                                    toggleChecklist(stage.id, item.id)
                                  }
                                />
                                <span
                                  className={cn(
                                    "text-sm",
                                    item.isCompleted
                                      ? "text-gray-400 line-through"
                                      : "text-gray-700"
                                  )}
                                >
                                  {item.label}
                                </span>
                              </label>
                            ))}
                          </div>
                        </div>

                        {/* Stage photos */}
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <h4 className="text-sm font-medium text-gray-700">
                              Photos ({photoCount})
                            </h4>
                            {!isApproved && (
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleUploadPhoto(stage.id)}
                              >
                                <Upload className="h-3.5 w-3.5" />
                                Upload
                              </Button>
                            )}
                          </div>
                          {stagePhotos.length > 0 ? (
                            <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6">
                              {stagePhotos.map((photo) => (
                                <button
                                  key={photo.id}
                                  onClick={() => setLightboxPhoto(photo)}
                                  className="group relative aspect-square overflow-hidden rounded-lg bg-gray-100"
                                >
                                  {/* eslint-disable-next-line @next/next/no-img-element */}
                                  <img
                                    src={photo.thumbnailUrl || photo.url}
                                    alt={photo.caption || photo.fileName}
                                    className="h-full w-full object-cover transition-transform group-hover:scale-105"
                                  />
                                </button>
                              ))}
                            </div>
                          ) : (
                            <p className="py-2 text-sm text-gray-400">
                              No photos for this stage yet.
                            </p>
                          )}
                        </div>

                        {/* Action buttons */}
                        {!isApproved && (
                          <div className="flex flex-wrap gap-2 pt-2">
                            {(isActive || isRejected) && canSubmit && (
                              <Button
                                size="sm"
                                disabled={submittingStage === stage.id}
                                onClick={() => submitForApproval(stage.id)}
                              >
                                {submittingStage === stage.id ? (
                                  <Loader2 className="h-4 w-4 animate-spin" />
                                ) : (
                                  <CheckCircle2 className="h-4 w-4" />
                                )}
                                Submit for Approval
                              </Button>
                            )}
                            {isAwaiting && (
                              <>
                                <Button
                                  size="sm"
                                  disabled={submittingStage === stage.id}
                                  onClick={() => approveStage(stage.id)}
                                  className="bg-emerald-600 hover:bg-emerald-700"
                                >
                                  <CheckCircle2 className="h-4 w-4" />
                                  Approve
                                </Button>
                                <Button
                                  size="sm"
                                  variant="destructive"
                                  disabled={submittingStage === stage.id}
                                  onClick={() => rejectStage(stage.id)}
                                >
                                  <XCircle className="h-4 w-4" />
                                  Reject
                                </Button>
                              </>
                            )}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </TabsContent>

        {/* Photos Tab */}
        <TabsContent value="photos" className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <Select
              value={photoFilter}
              onChange={(e) => setPhotoFilter(e.target.value)}
              className="sm:w-44"
            >
              <option value="">All Categories</option>
              <option value="BEFORE">Before</option>
              <option value="MATERIALS">Materials</option>
              <option value="BOARDING">Boarding</option>
              <option value="FIXINGS">Fixings</option>
              <option value="MESH">Mesh</option>
              <option value="BASECOAT">Basecoat</option>
              <option value="PRIMER">Primer</option>
              <option value="FINISH">Finish</option>
              <option value="SNAG">Snag</option>
              <option value="COMPLETION">Completion</option>
              <option value="GENERAL">General</option>
            </Select>
            <Button onClick={() => handleUploadPhoto()}>
              <Upload className="h-4 w-4" />
              Upload Photo
            </Button>
          </div>

          {filteredPhotos.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-gray-300 py-16">
              <Camera className="h-12 w-12 text-gray-300" />
              <h3 className="mt-4 text-lg font-medium text-gray-900">
                No photos
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                Upload photos to document progress.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
              {filteredPhotos.map((photo) => (
                <button
                  key={photo.id}
                  onClick={() => setLightboxPhoto(photo)}
                  className="group relative aspect-square overflow-hidden rounded-xl bg-gray-100"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={photo.thumbnailUrl || photo.url}
                    alt={photo.caption || photo.fileName}
                    className="h-full w-full object-cover transition-transform group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                  <div className="absolute bottom-0 left-0 right-0 p-2 opacity-0 transition-opacity group-hover:opacity-100">
                    <Badge className="bg-black/60 text-white text-[10px]">
                      {photo.category}
                    </Badge>
                  </div>
                  <div className="absolute right-2 top-2 opacity-0 transition-opacity group-hover:opacity-100">
                    <Eye className="h-5 w-5 text-white drop-shadow-sm" />
                  </div>
                </button>
              ))}
            </div>
          )}
        </TabsContent>

        {/* Snags Tab */}
        <TabsContent value="snags" className="space-y-4">
          <div className="flex items-center justify-end">
            <Button onClick={() => setShowSnagDialog(true)}>
              <Plus className="h-4 w-4" />
              New Snag
            </Button>
          </div>

          {snags.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-gray-300 py-16">
              <AlertTriangle className="h-12 w-12 text-gray-300" />
              <h3 className="mt-4 text-lg font-medium text-gray-900">
                No snags
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                No defects have been reported yet.
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              {snags.map((snag) => {
                const isSnagExpanded = expandedSnag === snag.id;
                return (
                  <Card
                    key={snag.id}
                    className={cn(
                      "transition-shadow",
                      isSnagExpanded && "shadow-md"
                    )}
                  >
                    <button
                      onClick={() =>
                        setExpandedSnag(isSnagExpanded ? null : snag.id)
                      }
                      className="flex w-full items-center justify-between p-4 text-left"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <div
                          className={cn(
                            "h-2.5 w-2.5 shrink-0 rounded-full",
                            snag.severity === "CRITICAL" && "bg-red-500",
                            snag.severity === "HIGH" && "bg-orange-500",
                            snag.severity === "MEDIUM" && "bg-amber-500",
                            snag.severity === "LOW" && "bg-blue-500"
                          )}
                        />
                        <div className="min-w-0">
                          <p className="truncate font-medium text-gray-900">
                            {snag.title}
                          </p>
                          <div className="mt-0.5 flex items-center gap-2 text-xs text-gray-500">
                            <span>{snag.status.replace(/_/g, " ")}</span>
                            {snag.assignedTo && (
                              <>
                                <span>·</span>
                                <span>{snag.assignedTo.name}</span>
                              </>
                            )}
                            {snag.deadline && (
                              <>
                                <span>·</span>
                                <span>Due {formatDate(snag.deadline)}</span>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge
                          className={cn(
                            "text-[11px]",
                            getSeverityColor(snag.severity)
                          )}
                        >
                          {snag.severity}
                        </Badge>
                        {isSnagExpanded ? (
                          <ChevronDown className="h-4 w-4 text-gray-400" />
                        ) : (
                          <ChevronRight className="h-4 w-4 text-gray-400" />
                        )}
                      </div>
                    </button>

                    {isSnagExpanded && (
                      <div className="border-t border-gray-100 p-4 space-y-3">
                        {snag.description && (
                          <p className="text-sm text-gray-600">
                            {snag.description}
                          </p>
                        )}
                        <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-500">
                          {snag.location && (
                            <span className="flex items-center gap-1">
                              <MapPin className="h-3 w-3" />
                              {snag.location}
                            </span>
                          )}
                          {snag.reportedBy && (
                            <span>Reported by {snag.reportedBy.name}</span>
                          )}
                          <span>
                            Created {formatDate(snag.createdAt)}
                          </span>
                        </div>
                        {snag.photos && snag.photos.length > 0 && (
                          <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6">
                            {snag.photos.map((photo) => (
                              <button
                                key={photo.id}
                                onClick={() => setLightboxPhoto(photo)}
                                className="group relative aspect-square overflow-hidden rounded-lg bg-gray-100"
                              >
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                  src={photo.thumbnailUrl || photo.url}
                                  alt={photo.caption || photo.fileName}
                                  className="h-full w-full object-cover transition-transform group-hover:scale-105"
                                />
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </Card>
                );
              })}
            </div>
          )}
        </TabsContent>
      </Tabs>

      {/* Photo Lightbox */}
      <Dialog
        open={!!lightboxPhoto}
        onOpenChange={() => setLightboxPhoto(null)}
      >
        <DialogContent className="max-w-3xl p-0 overflow-hidden">
          <DialogHeader className="sr-only">
            <DialogTitle>
              {lightboxPhoto?.caption || lightboxPhoto?.fileName || "Photo"}
            </DialogTitle>
            <DialogDescription>Photo preview</DialogDescription>
          </DialogHeader>
          {lightboxPhoto && (
            <div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={lightboxPhoto.url}
                alt={lightboxPhoto.caption || lightboxPhoto.fileName}
                className="w-full"
              />
              <div className="flex items-center justify-between p-4">
                <div>
                  <p className="font-medium text-gray-900">
                    {lightboxPhoto.caption || lightboxPhoto.fileName}
                  </p>
                  <p className="text-xs text-gray-500">
                    {lightboxPhoto.category}
                    {lightboxPhoto.uploadedBy &&
                      ` · ${lightboxPhoto.uploadedBy.name}`}
                    {lightboxPhoto.createdAt &&
                      ` · ${formatDate(lightboxPhoto.createdAt)}`}
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setLightboxPhoto(null)}
                >
                  <X className="h-4 w-4" />
                  Close
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* New Snag Dialog */}
      <Dialog open={showSnagDialog} onOpenChange={setShowSnagDialog}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Report New Snag</DialogTitle>
            <DialogDescription>
              Document a defect or issue that needs attention.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleCreateSnag} className="space-y-4">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Title *
              </label>
              <Input
                required
                value={snagForm.title}
                onChange={(e) =>
                  setSnagForm((f) => ({ ...f, title: e.target.value }))
                }
                placeholder="Brief description of the defect"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Description
              </label>
              <Textarea
                value={snagForm.description}
                onChange={(e) =>
                  setSnagForm((f) => ({ ...f, description: e.target.value }))
                }
                rows={3}
                placeholder="Detailed description..."
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                  Severity
                </label>
                <Select
                  value={snagForm.severity}
                  onChange={(e) =>
                    setSnagForm((f) => ({ ...f, severity: e.target.value }))
                  }
                >
                  <option value="LOW">Low</option>
                  <option value="MEDIUM">Medium</option>
                  <option value="HIGH">High</option>
                  <option value="CRITICAL">Critical</option>
                </Select>
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                  Location
                </label>
                <Input
                  value={snagForm.location}
                  onChange={(e) =>
                    setSnagForm((f) => ({ ...f, location: e.target.value }))
                  }
                  placeholder="e.g. Front elevation"
                />
              </div>
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Deadline
              </label>
              <Input
                type="date"
                value={snagForm.deadline}
                onChange={(e) =>
                  setSnagForm((f) => ({ ...f, deadline: e.target.value }))
                }
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setShowSnagDialog(false)}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={creatingSnag}>
                {creatingSnag ? "Creating..." : "Create Snag"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
