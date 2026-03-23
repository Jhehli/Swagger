import { NextResponse } from "next/server";
import { listTasks } from "@/lib/store";

export async function GET() {
  const tasks = listTasks().filter((task) => !task.completed);
  return NextResponse.json({ tasks, count: tasks.length });
}
