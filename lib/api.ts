import type { InvitationData } from "@/app/page"

const API_BASE = "/api"

export class InvitationAPI {
  static async create(data: Omit<InvitationData, "id">): Promise<{ invitation: InvitationData; shareUrl: string }> {
    const response = await fetch(`${API_BASE}/invitations`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.error || "Failed to create invitation")
    }

    return response.json()
  }

  static async get(id: string): Promise<InvitationData> {
    const response = await fetch(`${API_BASE}/invitations/${id}`)

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.error || "Failed to fetch invitation")
    }

    const data = await response.json()
    return data.invitation
  }

  static async update(id: string, data: Partial<InvitationData>): Promise<InvitationData> {
    const response = await fetch(`${API_BASE}/invitations/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.error || "Failed to update invitation")
    }

    const result = await response.json()
    return result.invitation
  }

  static async delete(id: string): Promise<void> {
    const response = await fetch(`${API_BASE}/invitations/${id}`, {
      method: "DELETE",
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.error || "Failed to delete invitation")
    }
  }
}

export type RSVPData = {
  id: string;
  invitationId: string;
  name: string;
  email: string;
  response: "attending" | "not-attending" | "maybe";
  guestCount?: number;
  message?: string;
  dietaryRestrictions?: string;
  submittedAt: Date;
};

export type SubmitRSVPData = {
  name: string;
  email: string;
  response: "attending" | "not-attending" | "maybe";
  guestCount?: number;
  message?: string;
  dietaryRestrictions?: string;
};

export class RSVPAPI {
  static async submit(invitationId: string, data: SubmitRSVPData): Promise<void> {
    const response = await fetch(`${API_BASE}/rsvp`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ invitationId, ...data }),
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.error || "Failed to submit RSVP")
    }
  }

  static async getRSVPs(invitationId: string): Promise<{ rsvps: RSVPData[]; summary: { attending: number; notAttending: number; maybe: number } }> {
    const response = await fetch(`${API_BASE}/rsvp?invitationId=${invitationId}`)

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.error || "Failed to fetch RSVPs")
    }

    return response.json()
  }
}
