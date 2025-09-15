import { type NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import { invitationSchema } from "@/lib/validations";
import { z } from "zod";

const prisma = new PrismaClient();

export async function POST(request: NextRequest) {
  try {
    const json = await request.json();
    const data = invitationSchema.parse(json);

    const invitation = await prisma.invitation.create({
      data: {
        ...data,
        description: data.description || '',  // Ensure description is never undefined
        message: data.message || ''  // Ensure message is never undefined
      },
    });

    return NextResponse.json({
      success: true,
      invitation,
      shareUrl: `${
        process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"
      }/invitation/${invitation.id}`,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.issues }, { status: 400 });
    }
    console.error("Error creating invitation:", error);
    return NextResponse.json(
      { error: "Failed to create invitation" },
      { status: 500 }
    );
  }
}
