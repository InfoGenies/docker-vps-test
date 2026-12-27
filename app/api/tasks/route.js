import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "../../../lib/prisma.js";

const createTaskSchema = z
  .object({
    text: z.string().trim().min(1).max(200),
  })
  .strict();

export async function GET() {
  try {
    const tasks = await prisma.task.findMany({
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(tasks);
  } catch (error) {
    console.error("GET /api/tasks failed:", error);
    return NextResponse.json(
      { error: "Unable to load tasks." },
      { status: 500 },
    );
  }
}

export async function POST(request) {
  let body;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Request body must be valid JSON." },
      { status: 400 },
    );
  }

  const result = createTaskSchema.safeParse(body);

  if (!result.success) {
    return NextResponse.json(
      { error: "Task text must be between 1 and 200 characters." },
      { status: 400 },
    );
  }

  try {
    const task = await prisma.task.create({
      data: { text: result.data.text },
    });

    return NextResponse.json(task, { status: 201 });
  } catch (error) {
    console.error("POST /api/tasks failed:", error);
    return NextResponse.json(
      { error: "Unable to save task." },
      { status: 500 },
    );
  }
}
