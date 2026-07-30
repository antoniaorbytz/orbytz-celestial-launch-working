import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { saveSubscriber, type SubscribeResult } from "./subscribers.server";

const subscribeSchema = z.object({
  firstName: z.string().trim().min(1, "Please enter your first name").max(80),
  email: z.string().trim().email("Please enter a valid email address").max(254),
  marketingConsent: z.boolean(),
  source: z.string().max(60).optional(),
  /** Honeypot — must stay empty. Real people never see this field. */
  company: z.string().max(0).optional().or(z.literal("")),
});

export const subscribe = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => subscribeSchema.parse(data))
  .handler(async ({ data }): Promise<SubscribeResult> => {
    if (data.company) return { status: "subscribed" }; // silently drop bots

    return saveSubscriber({
      firstName: data.firstName,
      email: data.email,
      marketingConsent: data.marketingConsent,
      source: data.source || "website",
    });
  });