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

    const project = await prisma.project.findUnique({ where: { id } });
    if (!project) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }

    const stages = await prisma.projectStage.findMany({
      where: { projectId: id },
      include: {
        checklist: { orderBy: { sortOrder: "asc" } },
        approval: true,
        _count: { select: { photos: true } },
      },
      orderBy: { stageOrder: "asc" },
    });

    return NextResponse.json(stages);
  } catch (error) {
    console.error("GET /api/projects/[id]/stages error:", error);
    return NextResponse.json(
      { error: "Failed to fetch stages" },
      { status: 500 }
    );
  }
}
