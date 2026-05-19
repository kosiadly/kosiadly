import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string; snagId: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id, snagId } = await params;

    const snag = await prisma.snag.findFirst({
      where: { id: snagId, projectId: id },
      include: {
        reportedBy: { select: { id: true, name: true } },
        assignedTo: { select: { id: true, name: true } },
        photos: true,
        project: { select: { id: true, name: true, address: true } },
      },
    });

    if (!snag) {
      return NextResponse.json({ error: "Snag not found" }, { status: 404 });
    }

    return NextResponse.json(snag);
  } catch (error) {
    console.error("GET /api/projects/[id]/snags/[snagId] error:", error);
    return NextResponse.json(
      { error: "Failed to fetch snag" },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string; snagId: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id, snagId } = await params;
    const body = await request.json();

    const existing = await prisma.snag.findFirst({
      where: { id: snagId, projectId: id },
    });

    if (!existing) {
      return NextResponse.json({ error: "Snag not found" }, { status: 404 });
    }

    const { deadline, ...rest } = body;
    const data: Record<string, unknown> = { ...rest };
    if (deadline !== undefined) data.deadline = deadline ? new Date(deadline) : null;
    if (data.status === "CLOSED" && !existing.resolvedAt) {
      data.resolvedAt = new Date();
    }
    if (data.assignedToId && existing.status === "NEW") {
      data.status = data.status || "ASSIGNED";
    }

    const snag = await prisma.snag.update({
      where: { id: snagId },
      data,
      include: {
        reportedBy: { select: { id: true, name: true } },
        assignedTo: { select: { id: true, name: true } },
        photos: true,
      },
    });

    return NextResponse.json(snag);
  } catch (error) {
    console.error("PUT /api/projects/[id]/snags/[snagId] error:", error);
    return NextResponse.json(
      { error: "Failed to update snag" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string; snagId: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id, snagId } = await params;

    const existing = await prisma.snag.findFirst({
      where: { id: snagId, projectId: id },
    });

    if (!existing) {
      return NextResponse.json({ error: "Snag not found" }, { status: 404 });
    }

    await prisma.snag.delete({ where: { id: snagId } });

    return NextResponse.json({ success: true, message: "Snag deleted" });
  } catch (error) {
    console.error("DELETE /api/projects/[id]/snags/[snagId] error:", error);
    return NextResponse.json(
      { error: "Failed to delete snag" },
      { status: 500 }
    );
  }
}
