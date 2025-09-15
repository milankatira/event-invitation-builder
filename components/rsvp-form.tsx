"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Card } from "@/components/ui/card"
import { X, CheckCircle } from "lucide-react"
import { rsvpSchema } from "@/lib/validations"
import { useState } from "react"

interface RSVPFormProps {
  invitationId: string
  onClose: () => void
  onRsvpSubmit: () => void
}

export function RSVPForm({ invitationId, onClose, onRsvpSubmit }: RSVPFormProps) {
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const form = useForm<z.infer<typeof rsvpSchema>>({
    resolver: zodResolver(rsvpSchema),
    defaultValues: {
      invitationId,
      name: "",
      email: "",
      response: "attending",
      guestCount: 1,
      message: "",
      dietaryRestrictions: "",
    },
  })

  const onSubmit = async (data: z.infer<typeof rsvpSchema>) => {
    setError(null)
    try {
      const response = await fetch("/api/rsvp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      })

      if (response.ok) {
        localStorage.setItem(`rsvp_${invitationId}`, JSON.stringify(data));
        setSubmitted(true);
        onRsvpSubmit();
      } else {
        const { error } = await response.json()
        setError(error || "Failed to submit RSVP. Please try again.")
      }
    } catch (_error) {
      setError("Failed to submit RSVP. Please try again.")
    }
  }

  const getResponseColor = (response: string) => {
    switch (response) {
      case "attending":
        return "text-green-600"
      case "not-attending":
        return "text-red-600"
      case "maybe":
        return "text-yellow-600"
      default:
        return "text-foreground"
    }
  }

  if (submitted) {
    return (
      <Card className="p-6 max-w-md mx-auto">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          <h3 className="text-xl font-semibold text-foreground">RSVP Submitted!</h3>
          <div className="space-y-2">
            <p className="text-muted-foreground">Thank you for your response, {form.getValues("name")}.</p>
            <p className={`font-medium ${getResponseColor(form.getValues("response"))}`}>
              Status:{" "}
              {form.getValues("response") === "attending"
                ? "Attending"
                : form.getValues("response") === "not-attending"
                  ? "Not Attending"
                  : "Maybe"}
            </p>
            {form.getValues("response") === "attending" && (form.getValues("guestCount") ?? 1) > 1 && (
              <p className="text-sm text-muted-foreground">Total guests: {form.getValues("guestCount")}</p>
            )}
          </div>
          <p className="text-sm text-muted-foreground">The host has been notified of your response.</p>
          <Button onClick={onClose} variant="outline" className="w-full bg-transparent">
            Close
          </Button>
        </div>
      </Card>
    )
  }

  return (
    <Card className="p-6 max-w-md mx-auto">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">RSVP to this Event</h3>
        <Button onClick={onClose} variant="ghost" size="sm">
          <X className="w-4 h-4" />
        </Button>
      </div>

      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md">
          <p className="text-sm text-red-600">{error}</p>
        </div>
      )}

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Name *</FormLabel>
                  <FormControl>
                    <Input placeholder="Your full name" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email *</FormLabel>
                  <FormControl>
                    <Input type="email" placeholder="your@email.com" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="response"
            render={({ field }) => (
              <FormItem className="space-y-3">
                <FormLabel>Will you attend? *</FormLabel>
                <FormControl>
                  <RadioGroup
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                    className="flex flex-col space-y-1"
                  >
                    <FormItem className="flex items-center space-x-3 space-y-0">
                      <FormControl>
                        <RadioGroupItem value="attending" />
                      </FormControl>
                      <FormLabel className="font-normal text-green-600">{`Yes, I'll be there!`}</FormLabel>
                    </FormItem>
                    <FormItem className="flex items-center space-x-3 space-y-0">
                      <FormControl>
                        <RadioGroupItem value="maybe" />
                      </FormControl>
                      <FormLabel className="font-normal text-yellow-600">Maybe / Not sure yet</FormLabel>
                    </FormItem>
                    <FormItem className="flex items-center space-x-3 space-y-0">
                      <FormControl>
                        <RadioGroupItem value="not-attending" />
                      </FormControl>
                      <FormLabel className="font-normal text-red-600">{`Sorry, can't make it`}</FormLabel>
                    </FormItem>
                  </RadioGroup>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {(form.watch("response") === "attending" || form.watch("response") === "maybe") && (
            <div className="space-y-4 p-4 bg-muted/50 rounded-lg">
              <FormField
                control={form.control}
                name="guestCount"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Number of guests (including yourself)</FormLabel>
                    <FormControl>
                      <Input type="number" min={1} max={10} {...field} onChange={e => field.onChange(parseInt(e.target.value, 10))}/>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="dietaryRestrictions"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Dietary restrictions or allergies</FormLabel>
                    <FormControl>
                      <Input placeholder="None, vegetarian, gluten-free, etc." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          )}

          <FormField
            control={form.control}
            name="message"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Message to host (optional)</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder={
                      form.watch("response") === "attending"
                        ? "Looking forward to it!"
                        : form.watch("response") === "not-attending"
                          ? "Sorry I can't make it, but hope you have a great time!"
                          : "Let me know if anything changes!"
                    }
                    rows={2}
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button type="submit" disabled={form.formState.isSubmitting} className="w-full" size="lg">
            {form.formState.isSubmitting ? "Submitting..." : "Submit RSVP"}
          </Button>
        </form>
      </Form>

      <div className="mt-4 pt-4 border-t border-border">
        <p className="text-xs text-muted-foreground text-center">
          You can update your RSVP anytime by submitting this form again with the same email address.
        </p>
      </div>
    </Card>
  )
}
