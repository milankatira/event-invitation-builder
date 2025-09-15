"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"

import { InvitationForm } from "@/components/invitation-form"
import { InvitationPreview } from "@/components/invitation-preview"
import { Card } from "@/components/ui/card"
import { invitationSchema } from "@/lib/validations"
import { ShareDialog } from "@/components/share-dialog"
import { motion } from "framer-motion"
import { useState } from "react"

export type InvitationData = z.infer<typeof invitationSchema>

export default function HomePage() {
  const [shareUrl, setShareUrl] = useState<string | null>(null)

  const form = useForm<InvitationData>({
    resolver: zodResolver(invitationSchema),
    defaultValues: {
      eventName: "",
      eventDate: "",
      eventTime: "",
      location: "",
      description: "",
      hostName: "",
      hostEmail: "",
      rsvpRequired: true,
      theme: "classic",
      message: "",
    },
  })

  const watchedData = form.watch()

  const onSubmit = async (data: InvitationData) => {
    const response = await fetch("/api/invitations", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    })

    if (response.ok) {
      const { shareUrl } = await response.json()
      setShareUrl(shareUrl)
    } else {
      // Handle error
      console.error("Failed to create invitation")
    }
  }

  return (
    <>
      <ShareDialog
        open={!!shareUrl}
        onOpenChange={() => setShareUrl(null)}
        shareUrl={shareUrl || ""}
        eventName={form.getValues("eventName")}
      />
      <div className="min-h-screen bg-background">
        <header className="border-b border-border bg-card">
          <div className="container mx-auto px-4 py-6">
            <h1 className="text-3xl font-bold text-foreground text-balance">
              Event Invitation Builder
            </h1>
            <p className="text-muted-foreground mt-2 text-pretty">
              Create beautiful invitations for your events in minutes
            </p>
          </div>
        </header>

        <main className="container mx-auto px-4 py-8">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Form Section */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-6"
            >
              <Card className="p-6">
                <h2 className="text-xl font-semibold text-foreground mb-4">
                  Event Details
                </h2>
                <InvitationForm form={form} onSubmit={onSubmit} />
              </Card>
            </motion.div>

            {/* Preview Section */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="space-y-6"
            >
              <Card className="p-6">
                <h2 className="text-xl font-semibold text-foreground mb-4">
                  Preview
                </h2>
                <InvitationPreview data={watchedData} />
              </Card>
            </motion.div>
          </div>
        </main>
      </div>
    </>
  )
}
