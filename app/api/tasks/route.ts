import { NextResponse } from "next/server";
import { addTask, listTasks } from "@/lib/store";

export async function GET() {
  const tasks = listTasks();
  return NextResponse.json({ tasks, total: tasks.length });
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const title = body?.title;

  if (typeof title !== "string" || !title.trim()) {
    return NextResponse.json(
      { error: "`title` e' obbligatorio" },
      { status: 400 }
    );
  }

  const task = addTask(title.trim());
  return NextResponse.json({ task }, { status: 201 });
}
