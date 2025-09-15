"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card } from "@/components/ui/card"
import { Copy, Mail, MessageSquare, Share2, ExternalLink, QrCode } from "lucide-react"
import { QRCodeSVG } from "qrcode.react"

interface ShareDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  shareUrl: string
  eventName: string
}

export function ShareDialog({ open, onOpenChange, shareUrl, eventName }: ShareDialogProps) {
  const [copied, setCopied] = useState(false)
  const [emailData, setEmailData] = useState({
    recipients: "",
    subject: `You're invited to ${eventName}!`,
    message: `Hi there!\n\nYou're invited to ${eventName}! Click the link below to view the invitation and RSVP:\n\n${shareUrl}\n\nLooking forward to seeing you there!`,
  })
  const [showQR, setShowQR] = useState(false)

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      console.error("Failed to copy:", error)
    }
  }

  const handleEmailShare = () => {
    const subject = encodeURIComponent(emailData.subject)
    const body = encodeURIComponent(emailData.message)
    const recipients = encodeURIComponent(emailData.recipients)

    const mailtoUrl = `mailto:${recipients}?subject=${subject}&body=${body}`
    window.open(mailtoUrl, "_blank")
  }

  const handleSocialShare = (platform: "twitter" | "facebook" | "whatsapp") => {
    const text = `You're invited to ${eventName}! ${shareUrl}`

    let url = ""
    switch (platform) {
      case "twitter":
        url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`
        break
      case "facebook":
        url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`
        break
      case "whatsapp":
        url = `https://wa.me/?text=${encodeURIComponent(text)}`
        break
    }

    window.open(url, "_blank", "width=600,height=400")
  }

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: eventName,
          text: `You're invited to ${eventName}!`,
          url: shareUrl,
        })
      } catch (error) {
        console.error("Error sharing:", error)
      }
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Share2 className="w-5 h-5" />
            Share Your Invitation
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Copy Link Section */}
          <Card className="p-4">
            <h3 className="font-medium text-foreground mb-3">Invitation Link</h3>
            <div className="flex gap-2">
              <Input value={shareUrl} readOnly className="flex-1" />
              <Button onClick={handleCopyLink} variant="outline">
                <Copy className="w-4 h-4 mr-2" />
                {copied ? "Copied!" : "Copy"}
              </Button>
            </div>
            <div className="flex gap-2 mt-3">
              <Button onClick={() => window.open(shareUrl, "_blank")} variant="outline" size="sm">
                <ExternalLink className="w-4 h-4 mr-2" />
                Preview
              </Button>
              <Button onClick={() => setShowQR(!showQR)} variant="outline" size="sm">
                <QrCode className="w-4 h-4 mr-2" />
                QR Code
              </Button>
                            {"share" in navigator && (
                <Button onClick={handleNativeShare} variant="outline" size="sm">
                  <Share2 className="w-4 h-4 mr-2" />
                  Share
                </Button>
              )}
            </div>

            {showQR && (
              <div className="mt-4 flex justify-center">
                <div className="p-4 bg-white rounded-lg">
                  <QRCodeSVG value={shareUrl} size={200} />
                </div>
              </div>
            )}
          </Card>

          {/* Email Sharing */}
          <Card className="p-4">
            <h3 className="font-medium text-foreground mb-3 flex items-center gap-2">
              <Mail className="w-4 h-4" />
              Send via Email
            </h3>
            <div className="space-y-3">
              <div>
                <Label htmlFor="recipients">Recipients (comma-separated)</Label>
                <Input
                  id="recipients"
                  placeholder="friend1@email.com, friend2@email.com"
                  value={emailData.recipients}
                  onChange={(e) => setEmailData((prev) => ({ ...prev, recipients: e.target.value }))}
                />
              </div>
              <div>
                <Label htmlFor="subject">Subject</Label>
                <Input
                  id="subject"
                  value={emailData.subject}
                  onChange={(e) => setEmailData((prev) => ({ ...prev, subject: e.target.value }))}
                />
              </div>
              <div>
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  rows={4}
                  value={emailData.message}
                  onChange={(e) => setEmailData((prev) => ({ ...prev, message: e.target.value }))}
                />
              </div>
              <Button onClick={handleEmailShare} className="w-full">
                <Mail className="w-4 h-4 mr-2" />
                Open Email Client
              </Button>
            </div>
          </Card>

          {/* Social Media Sharing */}
          <Card className="p-4">
            <h3 className="font-medium text-foreground mb-3 flex items-center gap-2">
              <MessageSquare className="w-4 h-4" />
              Share on Social Media
            </h3>
            <div className="grid grid-cols-3 gap-3">
              <Button
                onClick={() => handleSocialShare("whatsapp")}
                variant="outline"
                className="bg-green-50 hover:bg-green-100 border-green-200"
              >
                WhatsApp
              </Button>
              <Button
                onClick={() => handleSocialShare("twitter")}
                variant="outline"
                className="bg-blue-50 hover:bg-blue-100 border-blue-200"
              >
                Twitter
              </Button>
              <Button
                onClick={() => handleSocialShare("facebook")}
                variant="outline"
                className="bg-blue-50 hover:bg-blue-100 border-blue-200"
              >
                Facebook
              </Button>
            </div>
          </Card>

          {/* Tips */}
          <Card className="p-4 bg-muted/50">
            <h3 className="font-medium text-foreground mb-2">Sharing Tips</h3>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Your invitation link is unique and can be shared with anyone</li>
              <li>• Recipients can view the invitation and RSVP without creating an account</li>
              <li>• You can track RSVPs by visiting your invitation link</li>
              <li>• The QR code can be printed and shared physically</li>
            </ul>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  )
}
