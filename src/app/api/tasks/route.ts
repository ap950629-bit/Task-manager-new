import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const tasks = await prisma.task.findMany({
    where: { userId: "guest" },
    orderBy: { createdAt: "desc" }
  });

  return NextResponse.json(tasks);
}

export async function POST(request: Request) {
  const body = await request.json();
  const { title, description, priority, category, dueDate } = body;

  // Make sure the guest user exists first to satisfy the foreign key constraint
  await prisma.user.upsert({
    where: { id: "guest" },
    update: {},
    create: {
      id: "guest",
      name: "Guest User",
      email: "guest@example.com"
    }
  });

  const task = await prisma.task.create({
    data: {
      title,
      description,
      priority: priority || "MEDIUM",
      category: category || "GENERAL",
      dueDate: dueDate ? new Date(dueDate) : null,
      userId: "guest"
    }
  });

  return NextResponse.json(task);
}

export async function PUT(request: Request) {
  const body = await request.json();
  const { id, isCompleted, title, description, priority, category } = body;

  const task = await prisma.task.update({
    where: { id, userId: "guest" },
    data: {
      ...(isCompleted !== undefined && { isCompleted }),
      ...(title && { title }),
      ...(description !== undefined && { description }),
      ...(priority && { priority }),
      ...(category && { category })
    }
  });

  return NextResponse.json(task);
}

export async function DELETE(request: Request) {
  const url = new URL(request.url);
  const id = url.searchParams.get("id");

  if (!id) return new Response("Missing id", { status: 400 });

  await prisma.task.delete({
    where: { id, userId: "guest" }
  });

  return new Response("Deleted", { status: 200 });
}
