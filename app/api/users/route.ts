import { NextRequest, NextResponse } from "next/server";
import prisma from "../../../lib/prisma";

export async function GET() {
  try {
    const users = await prisma.user.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(users);
  } catch (error) {
    console.error("Error fetching users:", error);
    return NextResponse.json(
      { error: "Failed to fetch users" },
      { status: 500 },
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    if (
      typeof body.email !== "string" ||
      body.email.length === 0 ||
      (body.name !== undefined && typeof body.name !== "string")
    ) {
      return NextResponse.json(
        { error: "A valid email and optional name are required" },
        { status: 400 },
      );
    }

    const user = await prisma.user.create({
      data: {
        authProviderId: body.authProviderId ?? `mock-${body.email}`,
        email: body.email,
        name: body.name || body.email.split("@")[0],
      },
    });
    return NextResponse.json(user, { status: 201 });
  } catch (error) {
    console.error("Error creating user:", error);
    return NextResponse.json(
      { error: "Failed to create user" },
      { status: 500 },
    );
  }
}
