import { PrismaClient } from "@prisma/client";
import { InvitationView } from "@/components/invitation-view";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Link from "next/link";

const prisma = new PrismaClient();

async function getInvitation(id: string) {
  const invitation = await prisma.invitation.findUnique({
    where: { id },
  });
  return invitation;
}

export default async function InvitationPage({ params }: { params: { id: string } }) {
  const invitation = await getInvitation(params.id);

  if (!invitation) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="p-8 text-center max-w-md">
          <h1 className="text-2xl font-bold text-foreground mb-4">Invitation Not Found</h1>
          <p className="text-muted-foreground mb-6">
                        The invitation you&apos;re looking for doesn&apos;t exist or may have been removed.
          </p>
          <Button asChild>
                        <Link href="/">Create New Invitation</Link>
          </Button>
        </Card>
      </div>
    );
  }

  return <InvitationView invitation={invitation} />;
}
