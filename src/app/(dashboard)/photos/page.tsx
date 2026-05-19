"use client";

import { useState, useEffect } from "react";
import {
  Camera,
  Loader2,
  Filter,
  X,
  Image as ImageIcon,
  Calendar,
  FolderKanban,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { cn, formatDate } from "@/lib/utils";
import { PHOTO_CATEGORIES } from "@/lib/constants";
import type { PhotoType, ProjectWithRelations } from "@/lib/types";

type PhotoWithProject = PhotoType & {
  projectName: string;
  projectId: string;
};

export default function PhotosPage() {
  const [photos, setPhotos] = useState<PhotoWithProject[]>([]);
  const [projects, setProjects] = useState<ProjectWithRelations[]>([]);
  const [loading, setLoading] = useState(true);
  const [projectFilter, setProjectFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [selectedPhoto, setSelectedPhoto] = useState<PhotoWithProject | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const projectsRes = await fetch("/api/projects");
        if (!projectsRes.ok) return;
        const projectsList: ProjectWithRelations[] = await projectsRes.json();
        if (cancelled) return;
        setProjects(projectsList);

        const photoResults = await Promise.all(
          projectsList.map(async (project) => {
            try {
              const res = await fetch(`/api/projects/${project.id}/photos`);
              if (!res.ok) return [];
              const projectPhotos: PhotoType[] = await res.json();
              return projectPhotos.map((p) => ({
                ...p,
                projectName: project.name,
                projectId: project.id,
              }));
            } catch {
              return [];
            }
          })
        );

        if (!cancelled) setPhotos(photoResults.flat());
      } catch {
        // silently handle
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => { cancelled = true; };
  }, []);

  const filtered = photos.filter((p) => {
    if (projectFilter !== "All" && p.projectId !== projectFilter) return false;
    if (categoryFilter !== "All" && p.category !== categoryFilter) return false;
    return true;
  });

  const categoryBreakdown = PHOTO_CATEGORIES.reduce(
    (acc, cat) => {
      acc[cat.value] = photos.filter((p) => p.category === cat.value).length;
      return acc;
    },
    {} as Record<string, number>
  );

  const [weekStart] = useState(() => Date.now() - 7 * 86400000);

  const navigatePhoto = (direction: 1 | -1) => {
    if (!selectedPhoto) return;
    const idx = filtered.findIndex((p) => p.id === selectedPhoto.id);
    const next = idx + direction;
    if (next >= 0 && next < filtered.length) {
      setSelectedPhoto(filtered[next]);
    }
  };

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
        <h1 className="text-2xl font-bold text-gray-900">Photo Evidence</h1>
        <p className="text-gray-500 mt-1">All project documentation</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="rounded-xl border border-gray-100 bg-white p-5">
          <div className="flex items-center gap-3 mb-2">
            <Camera className="h-5 w-5 text-[#0f3f63]" />
            <span className="text-sm text-gray-500">Total Photos</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">{photos.length}</p>
        </div>
        <div className="rounded-xl border border-gray-100 bg-white p-5">
          <div className="flex items-center gap-3 mb-2">
            <FolderKanban className="h-5 w-5 text-[#0f3f63]" />
            <span className="text-sm text-gray-500">Projects</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">
            {new Set(photos.map((p) => p.projectId)).size}
          </p>
        </div>
        <div className="rounded-xl border border-gray-100 bg-white p-5">
          <div className="flex items-center gap-3 mb-2">
            <ImageIcon className="h-5 w-5 text-[#0f3f63]" />
            <span className="text-sm text-gray-500">Categories Used</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">
            {Object.values(categoryBreakdown).filter((c) => c > 0).length}
          </p>
        </div>
        <div className="rounded-xl border border-gray-100 bg-white p-5">
          <div className="flex items-center gap-3 mb-2">
            <Calendar className="h-5 w-5 text-[#0f3f63]" />
            <span className="text-sm text-gray-500">This Week</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">
            {photos.filter(
              (p) =>
                new Date(p.createdAt) >=
                new Date(weekStart)
            ).length}
          </p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-gray-400" />
          <span className="text-sm font-medium text-gray-600">Project:</span>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="rounded-lg border border-gray-300 px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#0f3f63]/50"
          >
            <option value="All">All Projects</option>
            {projects.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-gray-600">Category:</span>
          <div className="flex flex-wrap gap-1.5">
            <button
              onClick={() => setCategoryFilter("All")}
              className={cn(
                "rounded-full px-3 py-1 text-xs font-medium transition-colors",
                categoryFilter === "All"
                  ? "bg-[#0f3f63] text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              )}
            >
              All
            </button>
            {PHOTO_CATEGORIES.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setCategoryFilter(cat.value)}
                className={cn(
                  "rounded-full px-3 py-1 text-xs font-medium transition-colors",
                  categoryFilter === cat.value
                    ? "bg-[#0f3f63] text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                )}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-gray-100 bg-white p-12 text-center">
          <Camera className="h-12 w-12 text-gray-300 mx-auto mb-3" />
          <h3 className="text-lg font-semibold text-gray-900 mb-1">
            No photos found
          </h3>
          <p className="text-sm text-gray-500">
            {photos.length > 0
              ? "Try adjusting your filters."
              : "No photos have been uploaded yet."}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((photo) => (
            <button
              key={photo.id}
              onClick={() => setSelectedPhoto(photo)}
              className="group rounded-xl border border-gray-100 bg-white overflow-hidden text-left transition-shadow hover:shadow-md"
            >
              <div className="aspect-square bg-gray-100 relative overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photo.thumbnailUrl || photo.url}
                  alt={photo.caption || photo.fileName}
                  className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-2 left-2">
                  <span className="inline-flex rounded-full bg-black/60 px-2 py-0.5 text-xs font-medium text-white backdrop-blur-sm">
                    {PHOTO_CATEGORIES.find((c) => c.value === photo.category)?.label ?? photo.category}
                  </span>
                </div>
              </div>
              <div className="p-3">
                <p className="text-sm font-medium text-gray-900 truncate">
                  {photo.projectName}
                </p>
                <p className="text-xs text-gray-500 mt-0.5">
                  {formatDate(photo.createdAt)}
                </p>
              </div>
            </button>
          ))}
        </div>
      )}

      {selectedPhoto && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            className="relative max-w-4xl w-full max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedPhoto(null)}
              className="absolute -top-10 right-0 text-white/80 hover:text-white transition-colors"
            >
              <X className="h-6 w-6" />
            </button>

            <div className="relative flex-1 flex items-center justify-center">
              <button
                onClick={() => navigatePhoto(-1)}
                className="absolute left-2 z-10 rounded-full bg-black/40 p-2 text-white/80 hover:text-white hover:bg-black/60 transition-colors"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={selectedPhoto.url}
                alt={selectedPhoto.caption || selectedPhoto.fileName}
                className="max-h-[75vh] max-w-full rounded-xl object-contain"
              />

              <button
                onClick={() => navigatePhoto(1)}
                className="absolute right-2 z-10 rounded-full bg-black/40 p-2 text-white/80 hover:text-white hover:bg-black/60 transition-colors"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 text-center text-white">
              <p className="font-medium">
                {selectedPhoto.caption || selectedPhoto.fileName}
              </p>
              <p className="text-sm text-white/70 mt-1">
                {selectedPhoto.projectName} &middot;{" "}
                {PHOTO_CATEGORIES.find((c) => c.value === selectedPhoto.category)?.label ?? selectedPhoto.category} &middot;{" "}
                {formatDate(selectedPhoto.createdAt)}
              </p>
              {selectedPhoto.uploadedBy && (
                <p className="text-xs text-white/50 mt-1">
                  Uploaded by {selectedPhoto.uploadedBy.name}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
