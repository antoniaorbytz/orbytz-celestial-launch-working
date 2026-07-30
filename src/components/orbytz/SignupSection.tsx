import { useServerFn } from "@tanstack/react-start";
import { Check, Loader2 } from "lucide-react";
import { useId, useState, type FormEvent } from "react";
import { signup } from "@/content/orbytz";
import { subscribe } from "@/lib/subscribe.functions";
import { OrbytButton } from "./OrbytButton";
import { Reveal } from "./Reveal";
import { Starfield } from "./Starfield";

type Status = "idle" | "loading" | "success" | "already" | "error";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Analytics hook — fires a dataLayer/gtag event if either is present. */
function track(event: string, detail?: Record<string, unknown>) {
  const w = window as unknown as {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  };
  w.dataLayer?.push({ event, ...detail });
  w.gtag?.("event", event, detail ?? {});
}

export function SignupSection() {
  const submitSubscription = useServerFn(subscribe);
  const ids = useId();
  const [status, setStatus] = useState<Status>("idle");
  const [values, setValues] = useState({ firstName: "", email: "", consent: true, company: "" });
  const [errors, setErrors] = useState<{ firstName?: string; email?: string }>({});

  const validate = () => {
    const next: typeof errors = {};
    if (!values.firstName.trim()) next.firstName = "Please enter your first name.";
    if (!EMAIL_RE.test(values.email.trim()))
      next.email = "Please enter a valid email address.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === "loading") return;
    if (!validate()) return;

    setStatus("loading");
    track("orbytz_signup_submit");

    try {
      const result = await submitSubscription({
        data: {
          firstName: values.firstName,
          email: values.email,
          marketingConsent: values.consent,
          source: "prelaunch_homepage",
          company: values.company,
        },
      });

      if (result.status === "subscribed") {
        setStatus("success");
        track("orbytz_signup_success");
      } else if (result.status === "already") {
        setStatus("already");
        track("orbytz_signup_duplicate");
      } else {
        setStatus("error");
        track("orbytz_signup_error");
      }
    } catch {
      setStatus("error");
      track("orbytz_signup_error");
    }
  };

  const done = status === "success" || status === "already";

  return (
    <section
      id="join"
      className="relative scroll-mt-20 overflow-hidden py-28 sm:py-36"
      style={{ background: "var(--gradient-sky)" }}
    >
      <Starfield count={45} />
      <div className="orbyt-shell relative max-w-3xl">
        <Reveal className="text-center">
          <p className="orbyt-eyebrow">{signup.eyebrow}</p>
          <h2 className="mt-5 text-4xl leading-[1.05] sm:text-5xl">{signup.headline}</h2>
          <p className="text-cream/65 mx-auto mt-6 max-w-lg text-base leading-relaxed">
            {signup.body}
          </p>
        </Reveal>

        <Reveal delay={120} className="glass-panel mt-12 rounded-sm p-7 sm:p-10">
          {done ? (
            <div className="py-6 text-center" role="status" aria-live="polite">
              <span className="border-gold/40 text-gold mx-auto flex h-14 w-14 items-center justify-center rounded-full border">
                <Check size={24} aria-hidden />
              </span>
              <h3 className="mt-6 text-3xl">{signup.successTitle}</h3>
              <p className="text-cream/65 mx-auto mt-4 max-w-sm text-sm leading-relaxed">
                {status === "already" ? signup.alreadyBody : signup.successBody}
              </p>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="flex flex-col gap-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor={`${ids}-first`}
                    className="text-cream/70 text-[0.68rem] tracking-[0.24em] uppercase"
                  >
                    {signup.firstNameLabel}
                  </label>
                  <input
                    id={`${ids}-first`}
                    name="firstName"
                    autoComplete="given-name"
                    value={values.firstName}
                    onChange={(e) => setValues((v) => ({ ...v, firstName: e.target.value }))}
                    aria-invalid={!!errors.firstName}
                    aria-describedby={errors.firstName ? `${ids}-first-error` : undefined}
                    className="text-cream placeholder:text-cream/30 focus:border-gold h-13 rounded-sm border border-white/15 bg-white/5 px-4 text-base transition-colors outline-none"
                    placeholder="Alex"
                  />
                  {errors.firstName ? (
                    <p id={`${ids}-first-error`} className="text-destructive text-xs">
                      {errors.firstName}
                    </p>
                  ) : null}
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor={`${ids}-email`}
                    className="text-cream/70 text-[0.68rem] tracking-[0.24em] uppercase"
                  >
                    {signup.emailLabel}
                  </label>
                  <input
                    id={`${ids}-email`}
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    value={values.email}
                    onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? `${ids}-email-error` : undefined}
                    className="text-cream placeholder:text-cream/30 focus:border-gold h-13 rounded-sm border border-white/15 bg-white/5 px-4 text-base transition-colors outline-none"
                    placeholder="you@email.com"
                  />
                  {errors.email ? (
                    <p id={`${ids}-email-error`} className="text-destructive text-xs">
                      {errors.email}
                    </p>
                  ) : null}
                </div>
              </div>

              {/* Honeypot — hidden from people, catches bots. */}
              <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                <label htmlFor={`${ids}-company`}>Company</label>
                <input
                  id={`${ids}-company`}
                  name="company"
                  tabIndex={-1}
                  autoComplete="off"
                  value={values.company}
                  onChange={(e) => setValues((v) => ({ ...v, company: e.target.value }))}
                />
              </div>

              <label className="text-cream/60 flex cursor-pointer items-start gap-3 text-sm leading-relaxed">
                <input
                  type="checkbox"
                  name="marketingConsent"
                  checked={values.consent}
                  onChange={(e) => setValues((v) => ({ ...v, consent: e.target.checked }))}
                  className="accent-gold mt-1 h-4 w-4 shrink-0"
                />
                <span>{signup.consentLabel}</span>
              </label>

              {status === "error" ? (
                <p role="alert" className="text-destructive text-sm">
                  {signup.errorBody}
                </p>
              ) : null}

              <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
                <OrbytButton
                  type="submit"
                  size="lg"
                  disabled={status === "loading"}
                  className="w-full sm:w-auto"
                >
                  {status === "loading" ? (
                    <>
                      <Loader2 className="animate-spin" size={16} aria-hidden />
                      Entering
                    </>
                  ) : (
                    signup.submitLabel
                  )}
                </OrbytButton>
                <p className="text-cream/40 text-xs leading-relaxed">
                  {signup.privacyNote}{" "}
                  <a href="/privacy" className="hover:text-gold underline underline-offset-4">
                    Privacy Policy
                  </a>
                </p>
              </div>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}