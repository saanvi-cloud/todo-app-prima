import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// Toggle completed
export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;

  const todo = await prisma.todo.findUnique({
    where: { id },
  });

  if (!todo) {
    return NextResponse.json(
      { error: "Not found" },
      { status: 404 }
    );
  }

  const updated = await prisma.todo.update({
    where: { id },
    data: { completed: !todo.completed },
  });

  return NextResponse.json(updated);
}

// Delete todo
export async function DELETE(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;

  await prisma.todo.delete({
    where: { id },
  });

  return NextResponse.json({ message: "Deleted" });
}