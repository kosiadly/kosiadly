import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status");

    const where: Record<string, unknown> = {};
    if (status) where.status = status;

    const payments = await prisma.payment.findMany({
      where,
      include: {
        project: { select: { id: true, name: true, address: true } },
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(payments);
  } catch (error) {
    console.error("GET /api/payments error:", error);
    return NextResponse.json(
      { error: "Failed to fetch payments" },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { id, status, blockedReason } = body;

    if (!id || !status) {
      return NextResponse.json(
        { error: "Payment id and status are required" },
        { status: 400 }
      );
    }

    const payment = await prisma.payment.findUnique({
      where: { id },
      include: { project: true },
    });

    if (!payment) {
      return NextResponse.json(
        { error: "Payment not found" },
        { status: 404 }
      );
    }

    if (status === "READY") {
      const stages = await prisma.projectStage.findMany({
        where: { projectId: payment.projectId },
        orderBy: { stageOrder: "asc" },
      });

      const completionStage = stages.find((s) => s.stageName === "COMPLETION");
      if (completionStage) {
        const stagesUpToCompletion = stages.filter(
          (s) => s.stageOrder <= completionStage.stageOrder
        );
        const allApproved = stagesUpToCompletion.every(
          (s) => s.status === "APPROVED"
        );

        if (!allApproved) {
          return NextResponse.json(
            {
              error:
                "Cannot mark payment as READY: not all stages up to COMPLETION are approved",
            },
            { status: 400 }
          );
        }
      }
    }

    const data: Record<string, unknown> = { status };
    if (blockedReason !== undefined) data.blockedReason = blockedReason;
    if (status === "APPROVED") data.approvedAt = new Date();
    if (status === "PAID") data.paidAt = new Date();

    const updated = await prisma.payment.update({
      where: { id },
      data,
      include: {
        project: { select: { id: true, name: true, address: true } },
      },
    });

    return NextResponse.json(updated);
  } catch (error) {
    console.error("PUT /api/payments error:", error);
    return NextResponse.json(
      { error: "Failed to update payment" },
      { status: 500 }
    );
  }
}
