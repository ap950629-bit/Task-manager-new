import { NextResponse } from "next/server";
import { ensureGuestUser, prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await ensureGuestUser();
    const moods = await prisma.mood.findMany({
      where: { userId: "guest" },
      orderBy: { createdAt: "desc" },
      take: 10,
    });
    return NextResponse.json(moods);
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    await ensureGuestUser();
    const body = await request.json();
    const { rating, notes } = body;

    if (!rating || rating < 1 || rating > 5) {
      return NextResponse.json({ error: "Rating must be 1-5" }, { status: 400 });
    }

    const mood = await prisma.mood.create({
      data: {
        rating,
        notes: notes || null,
        userId: "guest",
      },
    });
    return NextResponse.json(mood);
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
