import { sql } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const result = await sql`SELECT NOW() AS time`;

    return NextResponse.json({
      success: true,
      message: "Neon database connected!",
      time: result[0].time,
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "Database connection failed" },
      { status: 500 }
    );
  }
}