/**
 * Server-only subscriber storage.
 *
 * Runs on the server with privileged credentials. The `subscribers` table has
 * row level security enabled with no public policies, so the list can never be
 * read or written from the browser.
 *
 * MIGRATING TO KLAVIYO / MAILCHIMP / SHOPIFY EMAIL LATER:
 * keep `saveSubscriber` as the single entry point and add the provider API call
 * at the marked spot below. Nothing in the UI needs to change.
 */

export type SubscribeResult =
  | { status: "subscribed" }
  | { status: "already" }
  | { status: "error"; message: string };

export type SubscriberInput = {
  firstName: string;
  email: string;
  marketingConsent: boolean;
  source: string;
};

export function normalizeEmail(email: string) {
  return email.trim().toLowerCase();
}

export async function saveSubscriber(input: SubscriberInput): Promise<SubscribeResult> {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const email = normalizeEmail(input.email);

  const { data: existing, error: lookupError } = await supabaseAdmin
    .from("subscribers")
    .select("id")
    .eq("email", email)
    .maybeSingle();

  if (lookupError) {
    console.error("[subscribers] lookup failed", lookupError);
    return { status: "error", message: "storage_unavailable" };
  }

  if (existing) return { status: "already" };

  const { error } = await supabaseAdmin.from("subscribers").insert({
    first_name: input.firstName.trim() || null,
    email,
    source: input.source,
    marketing_consent: input.marketingConsent,
    consent_timestamp: input.marketingConsent ? new Date().toISOString() : null,
    status: "subscribed",
  });

  if (error) {
    // Unique index race — treat as an existing subscriber.
    if (error.code === "23505") return { status: "already" };
    console.error("[subscribers] insert failed", error);
    return { status: "error", message: "storage_unavailable" };
  }

  // ---------------------------------------------------------------------
  // WELCOME EMAIL — intentionally not sent yet.
  // Requires a verified sender domain to be configured first. Once it is,
  // send the welcome email here and stamp `welcome_email_sent_at`.
  // ---------------------------------------------------------------------

  return { status: "subscribed" };
}