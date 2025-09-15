import React from "react";
import { Card } from "@/components/ui/card";
import { Calendar, Clock, MapPin, User } from "lucide-react";
import type { Invitation } from "@prisma/client";

interface PdfInvitationCardProps {
  invitation: Invitation;
  themeStyles: {
    container: string;
    header: string;
    accent: string;
    background: string;
    icon: string;
    decorative: React.ReactNode;
  };
}

export function PdfInvitationCard({ invitation, themeStyles }: PdfInvitationCardProps) {
  const formatDate = (dateString: string) => {
    if (!dateString) return "Date TBD";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const formatTime = (timeString: string) => {
    if (!timeString) return "Time TBD";
    const [hours, minutes] = timeString.split(":");
    const date = new Date();
    date.setHours(Number.parseInt(hours), Number.parseInt(minutes));
    return date.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };

  return (
    <div className={`w-[600px] mx-auto p-4 ${themeStyles.background}`}> {/* Fixed width for PDF */}
      <Card className={`p-8 relative overflow-hidden ${themeStyles.container}`}>
        {themeStyles.decorative}

        <div className="text-center space-y-8 relative z-10">
          {/* Header */}
          <div>
            <h1 className={`text-4xl font-bold ${themeStyles.header} text-balance mb-4`}>{invitation.eventName}</h1>
            {invitation.description && (
              <p className="text-muted-foreground text-lg text-pretty leading-relaxed">{invitation.description}</p>
            )}
          </div>

          {/* Event Details */}
          <div className="space-y-6">
            <div className="flex items-center justify-center gap-3 text-foreground">
              <Calendar className={`w-6 h-6 ${themeStyles.icon}`} />
              <span className="text-xl font-medium">{formatDate(invitation.eventDate)}</span>
            </div>

            <div className="flex items-center justify-center gap-3 text-foreground">
              <Clock className={`w-6 h-6 ${themeStyles.icon}`} />
              <span className="text-xl font-medium">{formatTime(invitation.eventTime)}</span>
            </div>

            <div className="flex items-center justify-center gap-3 text-foreground">
              <MapPin className={`w-6 h-6 ${themeStyles.icon}`} />
              <span className="text-xl font-medium text-center">{invitation.location}</span>
            </div>
          </div>

          {/* Host Information */}
          <div className="border-t border-border pt-6">
            <div className="flex items-center justify-center gap-2 text-muted-foreground">
              <User className={`w-5 h-5 ${themeStyles.icon}`} />
              <span className="text-lg">Hosted by {invitation.hostName}</span>
            </div>
            {invitation.hostEmail && <p className="text-muted-foreground mt-2">Contact: {invitation.hostEmail}</p>}
          </div>
        </div>
      </Card>
    </div>
  );
}
