import { PrismaClient } from "@prisma/client";
import { RSVPListView } from "@/components/rsvp-list-view";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Link from "next/link";

const prisma = new PrismaClient();

async function getInvitationData(id: string) {
  const invitation = await prisma.invitation.findUnique({
    where: { id },
  });

  if (!invitation) {
    return null;
  }

  const rsvps = await prisma.rSVP.findMany({
    where: { invitationId: id },
    orderBy: {
      submittedAt: "desc",
    },
  });

  const summary = {
    total: rsvps.length,
    attending: rsvps.filter((rsvp) => rsvp.response === "attending").length,
    notAttending: rsvps.filter((rsvp) => rsvp.response === "not-attending").length,
    maybe: rsvps.filter((rsvp) => rsvp.response === "maybe").length,
    totalGuests: rsvps
      .filter((rsvp) => rsvp.response === "attending")
      .reduce((sum, rsvp) => sum + (rsvp.guestCount || 1), 0),
  };

  return { invitation, rsvps, summary };
}

export default async function RSVPsPage({ params }: { params: { id: string } }) {
  const data = await getInvitationData(params.id);

  if (!data) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="p-8 text-center max-w-md">
          <h1 className="text-2xl font-bold text-foreground mb-4">Invitation Not Found</h1>
          <Button asChild>
                        <Link href="/">Go Home</Link>
          </Button>
        </Card>
      </div>
    );
  }

  return <RSVPListView invitation={data.invitation} rsvps={data.rsvps} summary={data.summary} />;
}
