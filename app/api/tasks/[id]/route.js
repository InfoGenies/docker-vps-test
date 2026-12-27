import { NextResponse } from "next/server";
import { Prisma } from "../../../../generated/prisma/client";
import { prisma } from "../../../../lib/prisma.js";

export async function DELETE(_request, { params }) {
  const { id } = await params;

  try {
    await prisma.task.delete({ where: { id } });
    return new Response(null, { status: 204 });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2025"
    ) {
      return NextResponse.json({ error: "Task not found." }, { status: 404 });
    }

    console.error("DELETE /api/tasks/[id] failed:", error);
    return NextResponse.json(
      { error: "Unable to delete task." },
      { status: 500 },
    );
  }
}
