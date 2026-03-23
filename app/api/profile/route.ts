import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    appName: "Next 10 API Demo",
    version: "1.0.0",
    author: "Codex + User",
    features: ["App Router", "TypeScript", "10 API endpoints"]
  });
}
