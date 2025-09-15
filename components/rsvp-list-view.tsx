"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Users, UserCheck, UserX, UserMinus, ArrowLeft, Mail, MessageSquare } from "lucide-react"
import type { RSVP, Invitation } from "@prisma/client"

interface RSVPSummary {
  total: number
  attending: number
  notAttending: number
  maybe: number
  totalGuests: number
}

interface RSVPListViewProps {
  invitation: Invitation
  rsvps: RSVP[]
  summary: RSVPSummary
}

export function RSVPListView({ invitation, rsvps, summary }: RSVPListViewProps) {
  const getResponseBadge = (response: string) => {
    switch (response) {
      case "attending":
        return <Badge className="bg-green-100 text-green-800 border-green-200">Attending</Badge>
      case "not-attending":
        return <Badge className="bg-red-100 text-red-800 border-red-200">Not Attending</Badge>
      case "maybe":
        return <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200">Maybe</Badge>
      default:
        return <Badge variant="secondary">Unknown</Badge>
    }
  }

  const formatDate = (dateString: Date) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
    })
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <div className="mb-8">
          <Button asChild variant="ghost" className="mb-4">
            <a href={`/invitation/${invitation.id}`}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Invitation
            </a>
          </Button>
          <h1 className="text-3xl font-bold text-foreground text-balance">RSVPs for {invitation.eventName}</h1>
          <p className="text-muted-foreground mt-2">{`Track who's coming to your event`}</p>
        </div>

        {/* Summary Cards */}
        {summary && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <Card className="p-4">
              <div className="flex items-center gap-3">
                <Users className="w-8 h-8 text-primary" />
                <div>
                  <p className="text-2xl font-bold text-foreground">{summary.total}</p>
                  <p className="text-sm text-muted-foreground">Total RSVPs</p>
                </div>
              </div>
            </Card>

            <Card className="p-4">
              <div className="flex items-center gap-3">
                <UserCheck className="w-8 h-8 text-green-600" />
                <div>
                  <p className="text-2xl font-bold text-green-600">{summary.attending}</p>
                  <p className="text-sm text-muted-foreground">Attending</p>
                </div>
              </div>
            </Card>

            <Card className="p-4">
              <div className="flex items-center gap-3">
                <UserMinus className="w-8 h-8 text-yellow-600" />
                <div>
                  <p className="text-2xl font-bold text-yellow-600">{summary.maybe}</p>
                  <p className="text-sm text-muted-foreground">Maybe</p>
                </div>
              </div>
            </Card>

            <Card className="p-4">
              <div className="flex items-center gap-3">
                <UserX className="w-8 h-8 text-red-600" />
                <div>
                  <p className="text-2xl font-bold text-red-600">{summary.notAttending}</p>
                  <p className="text-sm text-muted-foreground">Not Attending</p>
                </div>
              </div>
            </Card>
          </div>
        )}

        {summary && summary.totalGuests > 0 && (
          <Card className="p-4 mb-8 bg-primary/5 border-primary/20">
            <div className="text-center">
              <p className="text-lg font-semibold text-primary">Expected Guests: {summary.totalGuests}</p>
              <p className="text-sm text-muted-foreground">Total number of people attending (including plus ones)</p>
            </div>
          </Card>
        )}

        {/* RSVPs List */}
        <Card className="p-6">
          <h2 className="text-xl font-semibold text-foreground mb-4">All Responses</h2>

          {rsvps.length === 0 ? (
            <div className="text-center py-8">
              <Users className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No RSVPs yet</p>
              <p className="text-sm text-muted-foreground mt-2">
                Share your invitation link to start receiving responses
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {rsvps.map((rsvp, index) => (
                <div key={index} className="border border-border rounded-lg p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-medium text-foreground">{rsvp.name}</h3>
                      <p className="text-sm text-muted-foreground flex items-center gap-1">
                        <Mail className="w-3 h-3" />
                        {rsvp.email}
                      </p>
                    </div>
                    <div className="text-right">
                      {getResponseBadge(rsvp.response)}
                      {rsvp.submittedAt && (
                        <p className="text-xs text-muted-foreground mt-1">{formatDate(rsvp.submittedAt)}</p>
                      )}
                    </div>
                  </div>

                                    {rsvp.response === "attending" && rsvp.guestCount && rsvp.guestCount > 1 && (
                    <p className="text-sm text-muted-foreground mb-2">
                      <Users className="w-3 h-3 inline mr-1" />
                      Bringing {rsvp?.guestCount - 1} additional guest{rsvp.guestCount > 2 ? "s" : ""}
                      (Total: {rsvp.guestCount})
                    </p>
                  )}

                  {rsvp.dietaryRestrictions && (
                    <p className="text-sm text-muted-foreground mb-2">
                      <strong>Dietary restrictions:</strong> {rsvp.dietaryRestrictions}
                    </p>
                  )}

                  {rsvp.message && (
                    <div className="bg-muted/50 rounded p-3 mt-3">
                      <p className="text-sm text-muted-foreground flex items-start gap-2">
                        <MessageSquare className="w-3 h-3 mt-0.5 flex-shrink-0" />
                        {rsvp.message}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </div>
  )
}
