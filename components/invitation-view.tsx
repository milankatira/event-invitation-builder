"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, MapPin, User, Share2, Download, Users, CheckCircle, Mail } from "lucide-react"
import { RSVPForm } from "@/components/rsvp-form"
import type { Invitation } from "@prisma/client"
import { motion } from "framer-motion"
import { getThemeStyles } from "@/lib/themes";

interface InvitationViewProps {
  invitation: Invitation
}

export function InvitationView({ invitation }: InvitationViewProps) {
  const params = useParams()
  const [showRSVP, setShowRSVP] = useState(false)
  const [hasRSVPd, setHasRSVPd] = useState(false)

  useEffect(() => {
    const rsvpData = localStorage.getItem(`rsvp_${invitation.id}`)
    if (rsvpData) {
      setHasRSVPd(true)
    }
  }, [invitation.id])

  const formatDate = (dateString: string) => {
    if (!dateString) return "Date TBD"
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  const formatTime = (timeString: string) => {
    if (!timeString) return "Time TBD"
    const [hours, minutes] = timeString.split(":")
    const date = new Date()
    date.setHours(Number.parseInt(hours), Number.parseInt(minutes))
    return date.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    })
  }

  const handleShare = async () => {
    const url = window.location.href
    if (navigator.share) {
      try {
        await navigator.share({
          title: invitation?.eventName || "Event Invitation",
          text: `You're invited to ${invitation?.eventName}!`,
          url: url,
        })
      } catch (_error) {
        // Fallback to clipboard
        navigator.clipboard.writeText(url)
        alert("Link copied to clipboard!")
      }
    } else {
      navigator.clipboard.writeText(url)
      alert("Link copied to clipboard!")
    }
  }

  const handleEmailShare = () => {
    const subject = `You're invited to ${invitation.eventName}`;
    const body = `Hi!\n\nYou are invited to ${invitation.eventName} on ${formatDate(invitation.eventDate)} at ${formatTime(invitation.eventTime)}.\n\nView the invitation online:\n${window.location.href}\n\nDownload the PDF invitation:\n${window.location.origin}/api/invitations/${params.id}/pdf\n\nHope to see you there!\n\nHosted by ${invitation.hostName}`;

    window.location.href = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const themeStyles = getThemeStyles(invitation.theme)

  return (
    <div className={`min-h-screen ${themeStyles?.background}`}>
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        {/* Main Invitation Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Card className={`p-8 mb-6 relative overflow-hidden ${themeStyles?.container} transition-all duration-300`}>
            {themeStyles?.decorative}

            <div className="text-center space-y-8 relative z-10">
              {/* Header */}
              <div>
                <h1 className={`text-4xl font-bold ${themeStyles?.header} text-balance mb-4`}>{invitation.eventName}</h1>
                {invitation.description && (
                  <p className="text-muted-foreground text-lg text-pretty leading-relaxed">{invitation.description}</p>
                )}
              </div>

              {/* Event Details */}
              <div className="space-y-6">
                <div className="flex items-center justify-center gap-3 text-foreground">
                  <Calendar className={`w-6 h-6 ${themeStyles?.icon}`} />
                  <span className="text-xl font-medium">{formatDate(invitation.eventDate)}</span>
                </div>

                <div className="flex items-center justify-center gap-3 text-foreground">
                  <Clock className={`w-6 h-6 ${themeStyles?.icon}`} />
                  <span className="text-xl font-medium">{formatTime(invitation.eventTime)}</span>
                </div>

                <div className="flex items-center justify-center gap-3 text-foreground">
                  <MapPin className={`w-6 h-6 ${themeStyles?.icon}`} />
                  <span className="text-xl font-medium text-center">{invitation.location}</span>
                </div>
              </div>

              {/* Host Information */}
              <div className="border-t border-border pt-6">
                <div className="flex items-center justify-center gap-2 text-muted-foreground">
                  <User className={`w-5 h-5 ${themeStyles?.icon}`} />
                  <span className="text-lg">Hosted by {invitation.hostName}</span>
                </div>
                {invitation.hostEmail && <p className="text-muted-foreground mt-2">Contact: {invitation.hostEmail}</p>}
              </div>

              {/* RSVP Section */}
              {invitation.rsvpRequired && (
                <div className="border-t border-border pt-6 gap-2 flex flex-row justify-center items-center">
                  <Badge variant="secondary" className="text-base px-4 py-2">
                    RSVP Required
                  </Badge>
                  {hasRSVPd ? (
                    <div className="flex flex-col items-center gap-4 text-center p-4 bg-green-50 border border-green-200 rounded-lg">
                      <CheckCircle className="w-10 h-10 text-green-600" />
                      <p className="font-semibold text-green-800">Your RSVP has been recorded. Thank you!</p>
                      <Button variant="outline" onClick={() => setShowRSVP(true)} className="bg-transparent text-green-800 border-green-300 hover:bg-green-100">
                        Update your RSVP
                      </Button>
                    </div>
                  ) : !showRSVP ? (
                    <Button onClick={() => setShowRSVP(true)} size="lg" className="w-full max-w-xs">
                      RSVP Now
                    </Button>
                  ) : (
                    <RSVPForm
                      invitationId={params.id as string}
                      onClose={() => setShowRSVP(false)}
                      onRsvpSubmit={() => {
                        setHasRSVPd(true)
                        setShowRSVP(false)
                      }}
                    />
                  )}
                </div>
              )}
            </div>
          </Card>
        </motion.div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button onClick={handleShare} variant="outline" className="flex items-center gap-2 bg-transparent">
            <Share2 className="w-4 h-4" />
            Share Invitation
          </Button>

          <Button onClick={handleEmailShare} variant="outline" className="flex items-center gap-2 bg-transparent">
            <Mail className="w-4 h-4" />
            Share via Email
          </Button>

          <Button onClick={() => window.open(`/api/invitations/${params.id}/pdf`, '_blank')} variant="outline" className="flex items-center gap-2">
            <Download className="w-4 h-4" />
            Download PDF
          </Button>

          <Button asChild variant="outline" className="flex items-center gap-2 bg-transparent">
            <a href={`/invitation/${params.id}/rsvps`}>
              <Users className="w-4 h-4" />
              View RSVPs
            </a>
          </Button>
        </div>

        {/* Footer */}
        <div className="text-center mt-8 pt-6 border-t border-border">
          <p className="text-sm text-muted-foreground">Created with Event Invitation Builder</p>
        </div>
      </div>
    </div>
  )
}
