import { PrismaClient } from '@prisma/client';
import { notFound } from 'next/navigation';
import { PdfInvitationCard } from '@/components/pdf-invitation-card';
import { getThemeStyles } from '@/lib/themes';

const prisma = new PrismaClient();

async function getInvitation(id: string) {
  const invitation = await prisma.invitation.findUnique({
    where: { id },
  });
  await prisma.$disconnect();
  return invitation;
}

export default async function PdfRenderPage({ params }: { params: { id: string } }) {
  const invitation = await getInvitation(params.id);

  if (!invitation) {
    notFound();
  }

  const themeStyles = getThemeStyles(invitation.theme);

  return (
    <main>
      <PdfInvitationCard invitation={invitation} themeStyles={themeStyles} />
    </main>
  );
}