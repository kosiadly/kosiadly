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

    const snags = await prisma.snag.findMany({
      where: { projectId: id },
      include: {
        reportedBy: { select: { id: true, name: true } },
        assignedTo: { select: { id: true, name: true } },
        photos: true,
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(snags);
  } catch (error) {
    console.error("GET /api/projects/[id]/snags error:", error);
    return NextResponse.json(
      { error: "Failed to fetch snags" },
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
    const { title, description, severity, location, deadline, assignedToId } = body;

    if (!title) {
      return NextResponse.json(
        { error: "Title is required" },
        { status: 400 }
      );
    }

    const project = await prisma.project.findUnique({ where: { id } });
    if (!project) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }

    const snag = await prisma.snag.create({
      data: {
        projectId: id,
        title,
        description,
        severity: severity || "MEDIUM",
        status: assignedToId ? "ASSIGNED" : "NEW",
        location,
        deadline: deadline ? new Date(deadline) : null,
        reportedById: (session.user as { id: string }).id,
        assignedToId,
      },
      include: {
        reportedBy: { select: { id: true, name: true } },
        assignedTo: { select: { id: true, name: true } },
      },
    });

    return NextResponse.json(snag, { status: 201 });
  } catch (error) {
    console.error("POST /api/projects/[id]/snags error:", error);
    return NextResponse.json(
      { error: "Failed to create snag" },
      { status: 500 }
    );
  }
}
