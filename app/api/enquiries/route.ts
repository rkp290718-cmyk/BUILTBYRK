import { neon } from "@neondatabase/serverless";
import { NextResponse } from "next/server";



export async function POST(request: Request) {
  try {
    const databaseUrl = process.env.DATABASE_URL;

    if (!databaseUrl) {
      return NextResponse.json(
        { success: false, message: "Database is not configured." },
        { status: 500 }
      );
    }

    const body = await request.json();
    const { name, email, project, message } = body;

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof project !== "string" ||
      typeof message !== "string" ||
      !name.trim() ||
      !email.trim() ||
      !project.trim() ||
      !message.trim()
    ) {
      return NextResponse.json(
        { success: false, message: "Please complete all fields." },
        { status: 400 }
      );
    }

    if (
      name.length > 100 ||
      email.length > 255 ||
      project.length > 100 ||
      message.length > 5000 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    ) {
      return NextResponse.json(
        { success: false, message: "Please check your details." },
        { status: 400 }
      );
    }

    const sql = neon(databaseUrl);

    await sql`
      INSERT INTO enquiries (name, email, project, message)
      VALUES (
        ${name.trim()},
        ${email.trim()},
        ${project.trim()},
        ${message.trim()}
      )
    `;

    return NextResponse.json({
      success: true,
      message: "Your enquiry was received!"
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}