"use client";

import { PageHeader } from "@/components/layout/page-header";
import { PHOTO_CATEGORIES } from "@/lib/constants";
import { demoProjects } from "@/lib/mock-data";
import { Camera, Check, MapPin } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { PhotoCategory } from "@/lib/types";

export default function UploadPage() {
  const project = demoProjects[0];
  const [category, setCategory] = useState<PhotoCategory>("boarding");
  const [uploaded, setUploaded] = useState(false);

  return (
    <div className="mx-auto max-w-lg space-y-6">
      <PageHeader
        title="Upload evidence"
        description={project.address.split(",")[0]}
        breadcrumb="GPS & timestamp auto-captured"
      />

      <Card className="p-4 flex items-center gap-3 text-sm text-slate-600">
        <MapPin className="h-5 w-5 text-[#0f3f63]" />
        <span>53.428° N, 2.241° W · {new Date().toLocaleString("en-GB")}</span>
      </Card>

      <div>
        <p className="mb-2 text-sm font-medium text-slate-700">Photo category</p>
        <div className="flex flex-wrap gap-2">
          {PHOTO_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategory(cat.id)}
              className={`rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
                category === cat.id
                  ? "bg-[#0f3f63] text-white"
                  : "bg-white border border-slate-200 text-slate-600"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      <label className="block">
        <Card className="flex flex-col items-center justify-center border-2 border-dashed border-slate-200 p-12 cursor-pointer hover:border-[#0f3f63]/50 transition-colors">
          <Camera className="h-12 w-12 text-slate-400" />
          <p className="mt-4 font-medium text-slate-900">Tap to capture or select</p>
          <p className="mt-1 text-sm text-slate-500">Opens camera on mobile</p>
          <input
            type="file"
            accept="image/*"
            capture="environment"
            className="sr-only"
            onChange={() => setUploaded(true)}
          />
        </Card>
      </label>

      {uploaded && (
        <Card className="flex items-center gap-3 border-emerald-200 bg-emerald-50 p-4">
          <Check className="h-5 w-5 text-emerald-600" />
          <p className="text-sm font-medium text-emerald-800">
            Photo saved — tagged as {category}, organized under basecoat stage.
          </p>
        </Card>
      )}

      <Button
        className="w-full"
        size="lg"
        disabled={!uploaded}
        onClick={() => setUploaded(false)}
      >
        Upload another
      </Button>
    </div>
  );
}
