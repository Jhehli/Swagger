import { NextResponse } from "next/server";
import { deleteTask, getTaskById, updateTask } from "@/lib/store";

type RouteParams = {
  params: {
    id: string;
  };
};

export async function GET(_: Request, { params }: RouteParams) {
  const task = getTaskById(params.id);
  if (!task) {
    return NextResponse.json({ error: "Task non trovato" }, { status: 404 });
  }

  return NextResponse.json({ task });
}

export async function PATCH(request: Request, { params }: RouteParams) {
  const body = await request.json().catch(() => null);
  const task = updateTask(params.id, {
    title: body?.title,
    completed: body?.completed
  });

  if (!task) {
    return NextResponse.json({ error: "Task non trovato" }, { status: 404 });
  }

  return NextResponse.json({ task });
}

export async function DELETE(_: Request, { params }: RouteParams) {
  const removed = deleteTask(params.id);

  if (!removed) {
    return NextResponse.json({ error: "Task non trovato" }, { status: 404 });
  }

  return NextResponse.json({ deleted: true, id: params.id });
}
