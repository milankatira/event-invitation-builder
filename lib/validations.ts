import * as z from "zod";

export const invitationSchema = z.object({
  eventName: z.string().min(3, "Event name must be at least 3 characters"),
  eventDate: z.string().min(1, "Event date is required"),
  eventTime: z.string().min(1, "Event time is required"),
  location: z.string().min(3, "Location must be at least 3 characters"),
  hostName: z.string().min(3, "Host name must be at least 3 characters"),
  hostEmail: z.string().email("Invalid email address"),
  description: z.string().optional(),
  rsvpRequired: z.boolean().default(false),
  theme: z.string().default("default"),
  message: z.string().optional(),
});

export const rsvpSchema = z.object({
  invitationId: z.string(),
  name: z.string().min(3, "Name must be at least 3 characters"),
  email: z.string().email("Invalid email address"),
  response: z.enum(["attending", "not-attending", "maybe"]),
  guestCount: z.number().int().min(0).optional(),
  message: z.string().optional(),
  dietaryRestrictions: z.string().optional(),
});
