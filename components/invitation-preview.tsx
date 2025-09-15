"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, MapPin, User } from "lucide-react"
import type { InvitationData } from "@/app/page"
import { getThemeStyles } from "@/lib/themes";

interface InvitationPreviewProps {
  data: InvitationData
}

export function InvitationPreview({ data }: InvitationPreviewProps) {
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


  const themeStyles = getThemeStyles(data.theme)

  return (
    <div className="space-y-4">
      <Card className={`p-8 relative overflow-hidden ${themeStyles?.container} transition-all duration-300`}>
        {themeStyles?.decorative}

        <div className="text-center space-y-6 relative z-10">
          {/* Event Name */}
          <div>
            <h1 className={`text-3xl font-bold ${themeStyles?.header} text-balance mb-2`}>
              {data.eventName || "Your Event Name"}
            </h1>
            {data.description && (
              <p className="text-muted-foreground mt-3 text-pretty leading-relaxed">{data.description}</p>
            )}
          </div>

          {/* Event Details */}
          <div className="space-y-4">
            <div className="flex items-center justify-center gap-2 text-foreground">
              <Calendar className={`w-5 h-5 ${themeStyles?.icon}`} />
              <span className="font-medium">{formatDate(data.eventDate)}</span>
            </div>

            <div className="flex items-center justify-center gap-2 text-foreground">
              <Clock className={`w-5 h-5 ${themeStyles?.icon}`} />
              <span className="font-medium">{formatTime(data.eventTime)}</span>
            </div>

            <div className="flex items-center justify-center gap-2 text-foreground">
              <MapPin className={`w-5 h-5 ${themeStyles?.icon}`} />
              <span className="font-medium">{data.location || "Location TBD"}</span>
            </div>
          </div>

          {/* Host Information */}
          {data.hostName && (
            <div className="border-t border-border pt-6">
              <div className="flex items-center justify-center gap-2 text-muted-foreground">
                <User className="w-4 h-4" />
                <span>Hosted by {data.hostName}</span>
              </div>
            </div>
          )}

          {/* RSVP Badge */}
          {data.rsvpRequired && (
            <div className="flex justify-center pt-4">
              <Badge
                variant="secondary"
                className={`px-4 py-2 text-base font-semibold ${themeStyles?.badge}`}
              >
                RSVP Required
              </Badge>
            </div>
          )}
        </div>
      </Card>

      {/* Theme Preview */}
      <div className="text-center">
        <p className="text-sm text-muted-foreground">
          Theme: <span className="capitalize font-medium">{data.theme}</span>
        </p>
        <div className="flex justify-center gap-1 mt-2">
          {/* Theme color indicators */}
          {data.theme === "modern" && (
            <>
              <div className="w-3 h-3 rounded-full bg-primary"></div>
              <div className="w-3 h-3 rounded-full bg-secondary"></div>
            </> 
          )}
          {data.theme === "elegant" && (
            <>
              <div className="w-3 h-3 rounded-full bg-slate-600"></div>
              <div className="w-3 h-3 rounded-full bg-slate-400"></div>
            </>
          )}
          {data.theme === "festive" && (
            <>
              <div className="w-3 h-3 rounded-full bg-pink-500"></div>
              <div className="w-3 h-3 rounded-full bg-purple-500"></div>
              <div className="w-3 h-3 rounded-full bg-indigo-500"></div>
            </>
          )}
          {data.theme === "minimalist" && (
            <>
              <div className="w-3 h-3 rounded-full bg-gray-900"></div>
              <div className="w-3 h-3 rounded-full bg-gray-500"></div>
            </>
          )}
          {data.theme === "classic" && (
            <>
              <div className="w-3 h-3 rounded-full bg-primary"></div>
              <div className="w-3 h-3 rounded-full bg-muted"></div>
            </> 
          )}
        </div>
      </div>
    </div>
  )
}
