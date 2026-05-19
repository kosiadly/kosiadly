import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { PROJECT_STAGES, STAGE_CHECKLISTS } from "@/lib/constants";

export async function GET(_request: NextRequest) {
  try {
    await prisma.notification.deleteMany();
    await prisma.checklistItem.deleteMany();
    await prisma.stageApproval.deleteMany();
    await prisma.photo.deleteMany();
    await prisma.snag.deleteMany();
    await prisma.payment.deleteMany();
    await prisma.projectStage.deleteMany();
    await prisma.project.deleteMany();
    await prisma.user.deleteMany();
    await prisma.team.deleteMany();

    const passwordHash = await bcrypt.hash("demo123", 10);

    const owner = await prisma.user.create({
      data: {
        email: "owner@siteq.co.uk",
        name: "James Harrison",
        passwordHash,
        role: "OWNER",
        phone: "07700 900001",
      },
    });

    const office = await prisma.user.create({
      data: {
        email: "office@siteq.co.uk",
        name: "Sarah Mitchell",
        passwordHash,
        role: "OFFICE",
        phone: "07700 900002",
      },
    });

    const pm = await prisma.user.create({
      data: {
        email: "pm@siteq.co.uk",
        name: "David Clarke",
        passwordHash,
        role: "PROJECT_MANAGER",
        phone: "07700 900003",
      },
    });

    const teamAlpha = await prisma.team.create({
      data: { name: "Alpha Team", leaderId: null, color: "#0f3f63" },
    });

    const teamBravo = await prisma.team.create({
      data: { name: "Bravo Team", leaderId: null, color: "#10b981" },
    });

    const teamLeader = await prisma.user.create({
      data: {
        email: "leader@siteq.co.uk",
        name: "Mike Thompson",
        passwordHash,
        role: "TEAM_LEADER",
        phone: "07700 900004",
        teamId: teamAlpha.id,
      },
    });

    const worker = await prisma.user.create({
      data: {
        email: "worker@siteq.co.uk",
        name: "Tom Reynolds",
        passwordHash,
        role: "WORKER",
        phone: "07700 900005",
        teamId: teamAlpha.id,
      },
    });

    await prisma.team.update({
      where: { id: teamAlpha.id },
      data: { leaderId: teamLeader.id },
    });

    const projectsData = [
      {
        name: "Elm Court Renovation",
        address: "14 Elm Court, Bristol",
        postcode: "BS1 4DJ",
        city: "Bristol",
        status: "BOARDING",
        priority: "HIGH",
        progress: 35,
        budget: 48000,
        clientName: "Bristol Housing Trust",
        clientPhone: "0117 900 1234",
        clientEmail: "projects@bristolhousing.co.uk",
        managerId: pm.id,
        teamId: teamAlpha.id,
        startDate: new Date("2026-03-01"),
        targetEndDate: new Date("2026-07-15"),
        activeStageIndex: 4,
      },
      {
        name: "Oak Lane Apartments",
        address: "27 Oak Lane, Bath",
        postcode: "BA1 2LT",
        city: "Bath",
        status: "SSWP",
        priority: "MEDIUM",
        progress: 8,
        budget: 62000,
        clientName: "Westfield Estates",
        clientPhone: "01225 800 567",
        clientEmail: "info@westfieldestates.co.uk",
        managerId: pm.id,
        teamId: teamBravo.id,
        startDate: new Date("2026-04-15"),
        targetEndDate: new Date("2026-09-30"),
        activeStageIndex: 1,
      },
      {
        name: "Maple Drive EWI",
        address: "5 Maple Drive, Cardiff",
        postcode: "CF10 3NB",
        city: "Cardiff",
        status: "FINISH",
        priority: "URGENT",
        progress: 72,
        budget: 35000,
        clientName: "Cardiff Council",
        clientPhone: "029 2087 2000",
        clientEmail: "ewi@cardiff.gov.uk",
        managerId: pm.id,
        teamId: teamAlpha.id,
        startDate: new Date("2026-01-10"),
        targetEndDate: new Date("2026-05-30"),
        activeStageIndex: 8,
      },
      {
        name: "Birch Close Retrofit",
        address: "11 Birch Close, Exeter",
        postcode: "EX4 6PL",
        city: "Exeter",
        status: "COMPLETION",
        priority: "LOW",
        progress: 92,
        budget: 41000,
        clientName: "Devon Housing Group",
        clientPhone: "01392 400 890",
        clientEmail: "retrofit@devonhousing.org",
        managerId: pm.id,
        teamId: teamBravo.id,
        startDate: new Date("2025-11-01"),
        targetEndDate: new Date("2026-04-15"),
        activeStageIndex: 10,
      },
      {
        name: "Cedar Park Block B",
        address: "Block B, Cedar Park Estate, Swindon",
        postcode: "SN1 4AB",
        city: "Swindon",
        status: "SETUP",
        priority: "MEDIUM",
        progress: 0,
        budget: 55000,
        clientName: "Swindon Borough Council",
        clientPhone: "01793 463 000",
        clientEmail: "housing@swindon.gov.uk",
        managerId: pm.id,
        teamId: teamAlpha.id,
        startDate: new Date("2026-05-20"),
        targetEndDate: new Date("2026-10-31"),
        activeStageIndex: 0,
      },
    ];

    for (const pData of projectsData) {
      const { activeStageIndex, ...projectFields } = pData;
      const project = await prisma.project.create({ data: projectFields });

      for (const stageDef of PROJECT_STAGES) {
        let stageStatus = "LOCKED";
        if (stageDef.order < activeStageIndex) stageStatus = "APPROVED";
        else if (stageDef.order === activeStageIndex) stageStatus = "ACTIVE";

        const stage = await prisma.projectStage.create({
          data: {
            projectId: project.id,
            stageName: stageDef.name,
            stageOrder: stageDef.order,
            status: stageStatus,
            startedAt: stageDef.order <= activeStageIndex ? new Date() : null,
            completedAt: stageDef.order < activeStageIndex ? new Date() : null,
          },
        });

        const items = STAGE_CHECKLISTS[stageDef.name] || [];
        for (let i = 0; i < items.length; i++) {
          await prisma.checklistItem.create({
            data: {
              stageId: stage.id,
              label: items[i],
              isRequired: true,
              isCompleted: stageDef.order < activeStageIndex,
              completedAt:
                stageDef.order < activeStageIndex ? new Date() : null,
              sortOrder: i,
            },
          });
        }

        if (stageDef.order < activeStageIndex) {
          await prisma.stageApproval.create({
            data: {
              stageId: stage.id,
              status: "APPROVED",
              approverId: pm.id,
              approvedAt: new Date(),
            },
          });
        }
      }
    }

    const projects = await prisma.project.findMany();

    await prisma.snag.create({
      data: {
        projectId: projects[0].id,
        title: "Crack in basecoat at west elevation",
        description:
          "Hairline crack visible after drying. Needs re-coat in affected area.",
        severity: "MEDIUM",
        status: "ASSIGNED",
        location: "West elevation, 2nd floor",
        reportedById: teamLeader.id,
        assignedToId: worker.id,
      },
    });

    await prisma.snag.create({
      data: {
        projectId: projects[2].id,
        title: "Colour mismatch on south wall",
        description:
          "Finish coat colour differs between batches. Touch-up required.",
        severity: "HIGH",
        status: "NEW",
        location: "South wall, ground floor",
        reportedById: pm.id,
      },
    });

    await prisma.payment.create({
      data: {
        projectId: projects[0].id,
        amount: 12000,
        description: "Stage payment - Boarding complete",
        status: "PENDING",
        invoiceRef: "INV-2026-001",
      },
    });

    await prisma.payment.create({
      data: {
        projectId: projects[2].id,
        amount: 18000,
        description: "Stage payment - Finish in progress",
        status: "BLOCKED",
        invoiceRef: "INV-2026-002",
        blockedReason: "Finish stage not yet approved",
      },
    });

    await prisma.payment.create({
      data: {
        projectId: projects[3].id,
        amount: 41000,
        description: "Final payment - Project completion",
        status: "READY",
        invoiceRef: "INV-2026-003",
      },
    });

    const notificationsData = [
      {
        userId: pm.id,
        title: "Stage Approval Required",
        message:
          "Boarding stage on Elm Court Renovation is awaiting your approval.",
        type: "APPROVAL",
        actionUrl: `/projects/${projects[0].id}`,
      },
      {
        userId: owner.id,
        title: "Payment Blocked",
        message:
          "Payment INV-2026-002 for Maple Drive EWI is blocked. Finish stage not approved.",
        type: "PAYMENT",
        actionUrl: "/payments",
      },
      {
        userId: teamLeader.id,
        title: "New Snag Assigned",
        message:
          "You have been assigned a new snag on Elm Court Renovation: Crack in basecoat.",
        type: "SNAG",
        actionUrl: `/projects/${projects[0].id}/snags`,
      },
      {
        userId: office.id,
        title: "Project Ready for Payment",
        message:
          "Birch Close Retrofit has reached completion. Payment request ready.",
        type: "PAYMENT",
        actionUrl: "/payments",
      },
      {
        userId: pm.id,
        title: "Urgent Priority Project",
        message:
          "Maple Drive EWI is marked as urgent. Target end date approaching.",
        type: "WARNING",
        actionUrl: `/projects/${projects[2].id}`,
      },
    ];

    for (const n of notificationsData) {
      await prisma.notification.create({ data: n });
    }

    const userCount = await prisma.user.count();
    const projectCount = await prisma.project.count();
    const stageCount = await prisma.projectStage.count();
    const snagCount = await prisma.snag.count();
    const paymentCount = await prisma.payment.count();

    return NextResponse.json({
      success: true,
      message: "Database seeded successfully",
      counts: {
        users: userCount,
        projects: projectCount,
        stages: stageCount,
        snags: snagCount,
        payments: paymentCount,
      },
    });
  } catch (error) {
    console.error("Seed error:", error);
    return NextResponse.json(
      { error: "Failed to seed database", details: String(error) },
      { status: 500 }
    );
  }
}
