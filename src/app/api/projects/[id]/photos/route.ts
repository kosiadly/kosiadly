import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");
    const stageId = searchParams.get("stageId");

    const where: Record<string, unknown> = { projectId: id };
    if (category) where.category = category;
    if (stageId) where.stageId = stageId;

    const photos = await prisma.photo.findMany({
      where,
      include: {
        uploadedBy: { select: { id: true, name: true } },
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(photos);
  } catch (error) {
    console.error("GET /api/projects/[id]/photos error:", error);
    return NextResponse.json(
      { error: "Failed to fetch photos" },
      { status: 500 }
    );
  }
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const body = await request.json();
    const { url, thumbnailUrl, fileName, fileSize, mimeType, category, caption, latitude, longitude, takenAt, stageId, snagId } = body;

    if (!url || !fileName) {
      return NextResponse.json(
        { error: "URL and fileName are required" },
        { status: 400 }
      );
    }

    const project = await prisma.project.findUnique({ where: { id } });
    if (!project) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }

    const photo = await prisma.photo.create({
      data: {
        url,
        thumbnailUrl,
        fileName,
        fileSize,
        mimeType,
        category: category || "GENERAL",
        caption,
        latitude,
        longitude,
        takenAt: takenAt ? new Date(takenAt) : null,
        projectId: id,
        stageId,
        snagId,
        uploadedById: (session.user as { id: string }).id,
      },
      include: {
        uploadedBy: { select: { id: true, name: true } },
      },
    });

    return NextResponse.json(photo, { status: 201 });
  } catch (error) {
    console.error("POST /api/projects/[id]/photos error:", error);
    return NextResponse.json(
      { error: "Failed to create photo" },
      { status: 500 }
    );
  }
}
