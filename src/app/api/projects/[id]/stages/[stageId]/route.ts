import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string; stageId: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id, stageId } = await params;
    const body = await request.json();
    const { status, notes, rejectionReason } = body;

    const stage = await prisma.projectStage.findFirst({
      where: { id: stageId, projectId: id },
      include: {
        checklist: true,
        _count: { select: { photos: true } },
        approval: true,
      },
    });

    if (!stage) {
      return NextResponse.json({ error: "Stage not found" }, { status: 404 });
    }

    if (status === "AWAITING_APPROVAL") {
      const requiredIncomplete = stage.checklist.filter(
        (item) => item.isRequired && !item.isCompleted
      );
      if (requiredIncomplete.length > 0) {
        return NextResponse.json(
          {
            error: "Cannot advance: required checklist items not completed",
            incompleteItems: requiredIncomplete.map((i) => i.label),
          },
          { status: 400 }
        );
      }

      if (stage._count.photos === 0) {
        return NextResponse.json(
          { error: "Cannot advance: no photos uploaded for this stage" },
          { status: 400 }
        );
      }

      await prisma.projectStage.update({
        where: { id: stageId },
        data: { status: "AWAITING_APPROVAL" },
      });

      if (stage.approval) {
        await prisma.stageApproval.update({
          where: { id: stage.approval.id },
          data: { status: "PENDING", rejectedAt: null, rejectionReason: null, approvedAt: null },
        });
      } else {
        await prisma.stageApproval.create({
          data: {
            stageId,
            status: "PENDING",
          },
        });
      }
    } else if (status === "APPROVED") {
      await prisma.projectStage.update({
        where: { id: stageId },
        data: { status: "APPROVED", completedAt: new Date() },
      });

      if (stage.approval) {
        await prisma.stageApproval.update({
          where: { id: stage.approval.id },
          data: {
            status: "APPROVED",
            approverId: (session.user as { id: string }).id,
            approvedAt: new Date(),
          },
        });
      } else {
        await prisma.stageApproval.create({
          data: {
            stageId,
            status: "APPROVED",
            approverId: (session.user as { id: string }).id,
            approvedAt: new Date(),
          },
        });
      }

      const nextStage = await prisma.projectStage.findFirst({
        where: { projectId: id, stageOrder: stage.stageOrder + 1 },
      });

      if (nextStage) {
        await prisma.projectStage.update({
          where: { id: nextStage.id },
          data: { status: "ACTIVE", startedAt: new Date() },
        });
      }

      const allStages = await prisma.projectStage.findMany({
        where: { projectId: id },
      });
      const approvedCount = allStages.filter(
        (s) => s.id === stageId || s.status === "APPROVED"
      ).length;
      const progress = Math.round((approvedCount / allStages.length) * 100);

      const currentStageName = nextStage
        ? (
            await prisma.projectStage.findUnique({
              where: { id: nextStage.id },
            })
          )?.stageName
        : "CLOSED";

      await prisma.project.update({
        where: { id },
        data: {
          progress,
          status: currentStageName || stage.stageName,
          ...(progress === 100 ? { actualEndDate: new Date() } : {}),
        },
      });
    } else if (status === "REJECTED") {
      await prisma.projectStage.update({
        where: { id: stageId },
        data: { status: "REJECTED" },
      });

      if (stage.approval) {
        await prisma.stageApproval.update({
          where: { id: stage.approval.id },
          data: {
            status: "REJECTED",
            rejectedAt: new Date(),
            rejectionReason: rejectionReason || null,
          },
        });
      } else {
        await prisma.stageApproval.create({
          data: {
            stageId,
            status: "REJECTED",
            rejectedAt: new Date(),
            rejectionReason: rejectionReason || null,
          },
        });
      }
    } else {
      const updateData: Record<string, unknown> = { status };
      if (notes !== undefined) updateData.notes = notes;
      if (status === "IN_PROGRESS" && !stage.startedAt) {
        updateData.startedAt = new Date();
      }

      await prisma.projectStage.update({
        where: { id: stageId },
        data: updateData,
      });
    }

    const updated = await prisma.projectStage.findUnique({
      where: { id: stageId },
      include: {
        checklist: { orderBy: { sortOrder: "asc" } },
        approval: true,
        _count: { select: { photos: true } },
      },
    });

    return NextResponse.json(updated);
  } catch (error) {
    console.error("PUT /api/projects/[id]/stages/[stageId] error:", error);
    return NextResponse.json(
      { error: "Failed to update stage" },
      { status: 500 }
    );
  }
}
