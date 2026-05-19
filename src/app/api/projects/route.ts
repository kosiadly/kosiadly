import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { PROJECT_STAGES, STAGE_CHECKLISTS } from "@/lib/constants";

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status");
    const priority = searchParams.get("priority");
    const search = searchParams.get("search");

    const where: Record<string, unknown> = { isArchived: false };
    if (status) where.status = status;
    if (priority) where.priority = priority;
    if (search) {
      where.OR = [
        { name: { contains: search } },
        { address: { contains: search } },
      ];
    }

    const projects = await prisma.project.findMany({
      where,
      include: {
        manager: { select: { id: true, name: true, email: true } },
        team: { select: { id: true, name: true, color: true } },
        _count: { select: { photos: true, snags: true, payments: true } },
      },
      orderBy: { updatedAt: "desc" },
    });

    return NextResponse.json(projects);
  } catch (error) {
    console.error("GET /api/projects error:", error);
    return NextResponse.json(
      { error: "Failed to fetch projects" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { name, address, postcode, city, projectType, priority, budget, startDate, targetEndDate, notes, clientName, clientPhone, clientEmail, managerId, teamId } = body;

    if (!name || !address) {
      return NextResponse.json(
        { error: "Name and address are required" },
        { status: 400 }
      );
    }

    const project = await prisma.project.create({
      data: {
        name,
        address,
        postcode,
        city,
        projectType: projectType || "EWI",
        priority: priority || "MEDIUM",
        budget,
        startDate: startDate ? new Date(startDate) : null,
        targetEndDate: targetEndDate ? new Date(targetEndDate) : null,
        notes,
        clientName,
        clientPhone,
        clientEmail,
        managerId,
        teamId,
        status: "SETUP",
        progress: 0,
      },
    });

    for (const stageDef of PROJECT_STAGES) {
      const stage = await prisma.projectStage.create({
        data: {
          projectId: project.id,
          stageName: stageDef.name,
          stageOrder: stageDef.order,
          status: stageDef.order === 0 ? "ACTIVE" : "LOCKED",
          startedAt: stageDef.order === 0 ? new Date() : null,
        },
      });

      const items = STAGE_CHECKLISTS[stageDef.name] || [];
      for (let i = 0; i < items.length; i++) {
        await prisma.checklistItem.create({
          data: {
            stageId: stage.id,
            label: items[i],
            isRequired: true,
            isCompleted: false,
            sortOrder: i,
          },
        });
      }
    }

    const created = await prisma.project.findUnique({
      where: { id: project.id },
      include: {
        stages: { include: { checklist: true }, orderBy: { stageOrder: "asc" } },
        manager: { select: { id: true, name: true, email: true } },
        team: { select: { id: true, name: true, color: true } },
      },
    });

    return NextResponse.json(created, { status: 201 });
  } catch (error) {
    console.error("POST /api/projects error:", error);
    return NextResponse.json(
      { error: "Failed to create project" },
      { status: 500 }
    );
  }
}
