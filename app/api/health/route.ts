import { NextResponse } from "next/server";
import { getStore } from "@/lib/store";

export async function GET() {
  const store = getStore();
  const uptimeSeconds = Math.floor((Date.now() - store.startedAt) / 1000);

  return NextResponse.json({
    status: "ok",
    startedAt: new Date(store.startedAt).toISOString(),
    uptimeSeconds,
    timestamp: new Date().toISOString()
  });
}
