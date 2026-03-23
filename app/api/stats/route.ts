import { NextResponse } from "next/server";
import { getTaskStats } from "@/lib/store";

export async function GET() {
  return NextResponse.json(getTaskStats());
}
