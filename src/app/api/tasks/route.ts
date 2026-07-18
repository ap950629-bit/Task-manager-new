import { NextResponse } from "next/server";
import { ensureGuestUser, prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await ensureGuestUser();
    const tasks = await prisma.task.findMany({
      where: { userId: "guest" },
      orderBy: { createdAt: "desc" },
      include: { subtasks: true },
    });
    return NextResponse.json(tasks);
  } catch (e: any) {
    console.error("GET /api/tasks error:", e);
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    await ensureGuestUser();
    const body = await request.json();
    const { title, description, priority, category, dueDate } = body;

    if (!title) {
      return NextResponse.json({ error: "Title is required" }, { status: 400 });
    }

    const task = await prisma.task.create({
      data: {
        title,
        description: description || null,
        priority: priority || "MEDIUM",
        category: category || "GENERAL",
        dueDate: dueDate ? new Date(dueDate) : null,
        userId: "guest",
      },
    });
    return NextResponse.json(task);
  } catch (e: any) {
    console.error("POST /api/tasks error:", e);
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const { id, isCompleted, title, description, priority, category } = body;

    if (!id) {
      return NextResponse.json({ error: "Task id is required" }, { status: 400 });
    }

    const task = await prisma.task.update({
      where: { id, userId: "guest" },
      data: {
        ...(isCompleted !== undefined && { isCompleted }),
        ...(title && { title }),
        ...(description !== undefined && { description }),
        ...(priority && { priority }),
        ...(category && { category }),
      },
    });
    return NextResponse.json(task);
  } catch (e: any) {
    console.error("PUT /api/tasks error:", e);
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const url = new URL(request.url);
    const id = url.searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "Task id is required" }, { status: 400 });
    }

    await prisma.task.delete({ where: { id, userId: "guest" } });
    return NextResponse.json({ message: "Deleted" });
  } catch (e: any) {
    console.error("DELETE /api/tasks error:", e);
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
