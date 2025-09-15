import { type NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import { rsvpSchema } from "@/lib/validations";
import { z } from "zod";

const prisma = new PrismaClient();

export async function POST(request: NextRequest) {
  try {
    const json = await request.json();
    const data = rsvpSchema.parse(json);
    const { invitationId, ...rsvpData } = data;

    const newRSVP = await prisma.rSVP.upsert({
      where: {
        invitationId_email: {
          invitationId,
          email: rsvpData.email,
        },
      },
      update: rsvpData,
      create: {
        ...rsvpData,
        invitation: {
          connect: { id: invitationId },
        },
      },
    });

    return NextResponse.json({
      success: true,
      message: "RSVP submitted successfully",
      rsvp: newRSVP,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.issues }, { status: 400 });
    }
    console.error("Error submitting RSVP:", error);
    return NextResponse.json(
      { error: "Failed to submit RSVP" },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const invitationId = searchParams.get("invitationId");

    if (!invitationId) {
      return NextResponse.json(
        { error: "Invitation ID is required" },
        { status: 400 }
      );
    }

    const invitationRSVPs = await prisma.rSVP.findMany({
      where: { invitationId },
    });

    // Calculate summary statistics
    const summary = {
      total: invitationRSVPs.length,
      attending: invitationRSVPs.filter((rsvp) => rsvp.response === "attending")
        .length,
      notAttending: invitationRSVPs.filter(
        (rsvp) => rsvp.response === "not-attending"
      ).length,
      maybe: invitationRSVPs.filter((rsvp) => rsvp.response === "maybe").length,
      totalGuests: invitationRSVPs
        .filter((rsvp) => rsvp.response === "attending")
        .reduce((sum, rsvp) => sum + (rsvp.guestCount || 1), 0),
    };

    return NextResponse.json({
      rsvps: invitationRSVPs,
      summary,
    });
  } catch (error) {
    console.error("Error fetching RSVPs:", error);
    return NextResponse.json(
      { error: "Failed to fetch RSVPs" },
      { status: 500 }
    );
  }
}
