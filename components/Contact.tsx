"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FluidDropdown } from "@/components/ui/fluid-dropdown";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

// Replace with your Google Apps Script Web App URL
const SCRIPT_URL = process.env.NEXT_PUBLIC_GOOGLE_SCRIPT_URL || "";

function ContactIcon({
  name,
  className = "h-5 w-5",
}: {
  name: "info" | "form" | "pin" | "mail" | "phone" | "clock";
  className?: string;
}) {
  if (name === "pin") {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M12 21s7-5.1 7-12a7 7 0 1 0-14 0c0 6.9 7 12 7 12Z"
          stroke="currentColor"
          strokeWidth="2"
        />
        <path
          d="M12 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"
          stroke="currentColor"
          strokeWidth="2"
        />
      </svg>
    );
  }

  if (name === "mail") {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M4 7.5A2.5 2.5 0 0 1 6.5 5h11A2.5 2.5 0 0 1 20 7.5v9A2.5 2.5 0 0 1 17.5 19h-11A2.5 2.5 0 0 1 4 16.5v-9Z"
          stroke="currentColor"
          strokeWidth="2"
        />
        <path
          d="m6 8 6 5 6-5"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (name === "phone") {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M8.5 3.5 6 6c-.6.6-.8 1.5-.5 2.3 1.3 3.7 4.5 6.9 8.2 8.2.8.3 1.7.1 2.3-.5l2.5-2.5c.7-.7.7-1.9 0-2.6l-1.9-1.9c-.6-.6-1.6-.7-2.4-.2l-1.1.7a13.2 13.2 0 0 1-3.8-3.8l.7-1.1c.5-.8.4-1.8-.2-2.4L11 3.5c-.7-.7-1.9-.7-2.6 0Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (name === "clock") {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z"
          stroke="currentColor"
          strokeWidth="2"
        />
        <path
          d="M12 6v6l4 2"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (name === "form") {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M7 3h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"
          stroke="currentColor"
          strokeWidth="2"
        />
        <path
          d="M8 8h8M8 12h8M8 16h5"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 17h.01M10.2 9.1c.2-1.2 1.3-2.1 2.6-2.1 1.4 0 2.6 1.1 2.6 2.5 0 1.7-1.6 2.1-2.4 2.8-.5.4-.8.8-.8 1.7"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  );
}

export function Contact() {
  const formRef = React.useRef<HTMLFormElement>(null);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [isSuccess, setIsSuccess] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);
    setIsSuccess(false);

    if (!formRef.current) return;

    const formData = new FormData(formRef.current);
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      subject: formData.get("subject"),
      message: formData.get("message"),
      timestamp: new Date().toISOString(),
    };

    if (!SCRIPT_URL) {
      setError("Google Script URL is not configured. Please add NEXT_PUBLIC_GOOGLE_SCRIPT_URL to your .env file.");
      setIsSubmitting(false);
      return;
    }

    try {
      // Using 'no-cors' mode as requested for Google Apps Script
      // Note: 'no-cors' means headers like 'Content-Type' will be ignored by the browser
      // and defaulted to 'text/plain'. Google Apps Script's e.postData.contents will still receive the JSON string.
      await fetch(SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        credentials: "omit", // Ensure no cookies are sent for cross-origin
        body: JSON.stringify(data),
      });

      setIsSuccess(true);
      formRef.current.reset();
    } catch (err) {
      console.error("Submission error:", err);
      setError("Something went wrong. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative w-full scroll-mt-20">
      <div className="mx-auto w-full max-w-7xl px-4 py-20">
        <div className="text-center">
          <h2 className="text-3xl font-semibold tracking-wide text-primary">GET IN TOUCH</h2>
          <div className="mx-auto mt-2 h-1 w-14 rounded-full bg-primary" />
          <p className="mx-auto mt-3 max-w-3xl text-base text-muted-foreground">
            Reach out to collaborate, join our initiatives, or learn more about
            EIDC programs and events.
          </p>
        </div>

        <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-2">
          <Card className="h-full border-border/60 bg-background/30">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,0,0,0.10),transparent_55%)]" />
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />

            <CardHeader className="relative">
              <CardTitle className="flex items-center gap-3 text-xl font-semibold tracking-tight text-primary sm:text-2xl">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-border/60 bg-background/25 text-primary backdrop-blur">
                  <ContactIcon name="info" />
                </span>
                <span>Contact Info</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="relative flex h-full flex-col gap-5 pb-8">
              <div className="group flex items-start gap-4 rounded-2xl border border-border/60 bg-background/25 p-5 text-muted-foreground backdrop-blur transition-colors hover:bg-background/40">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/90 text-primary-foreground">
                  <ContactIcon name="pin" className="h-6 w-6" />
                </div>
                <div className="space-y-1.5">
                  <div className="text-base font-semibold text-foreground">Address</div>
                  <div className="text-base font-semibold leading-relaxed">
                    Entrepreneurship and Innovation Development Cell
                  </div>
                  <div className="text-base font-semibold leading-relaxed">
                    Rajalakshmi Engineering College
                  </div>
                  <div className="text-base font-semibold leading-relaxed">
                    Thandalam, Chennai – 602105
                  </div>
                </div>
              </div>

              <div className="group flex items-start gap-4 rounded-2xl border border-border/60 bg-background/25 p-5 text-muted-foreground backdrop-blur transition-colors hover:bg-background/40">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/90 text-primary-foreground">
                  <ContactIcon name="mail" className="h-6 w-6" />
                </div>
                <div className="space-y-1.5">
                  <div className="text-base font-semibold text-foreground">Email</div>
                  <a
                    className="text-base font-semibold text-primary underline-offset-4 hover:underline"
                    href="mailto:ecell@rajalakshmi.edu.in"
                  >
                    ecell@rajalakshmi.edu.in
                  </a>
                </div>
              </div>

              <div className="group flex items-start gap-4 rounded-2xl border border-border/60 bg-background/25 p-5 text-muted-foreground backdrop-blur transition-colors hover:bg-background/40">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/90 text-primary-foreground">
                  <ContactIcon name="phone" className="h-6 w-6" />
                </div>
                <div className="space-y-1.5">
                  <div className="text-base font-semibold text-foreground">Phone</div>
                  <a
                    className="text-base font-semibold text-primary underline-offset-4 hover:underline"
                    href="tel:+919876543210"
                  >
                    +91 98765 43210
                  </a>
                </div>
              </div>

              <div className="group mt-auto rounded-2xl border border-border/60 bg-background/25 p-5 backdrop-blur transition-colors hover:bg-background/40">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/90 text-primary-foreground">
                    <ContactIcon name="clock" className="h-6 w-6" />
                  </div>
                  <div className="space-y-2">
                    <div className="text-base font-semibold text-primary">Office Hours</div>
                    <div className="text-base font-semibold text-muted-foreground">
                      Monday - Friday: 9:00 AM - 6:00 PM
                    </div>
                    <div className="text-base font-semibold text-muted-foreground">
                      Saturday: 9:00 AM - 2:00 PM
                    </div>
                    <div className="text-base font-semibold text-muted-foreground">Sunday: Closed</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="h-full border-border/60 bg-background/30">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,0,0,0.10),transparent_55%)]" />
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />

            <CardHeader className="relative">
              <CardTitle className="flex items-center gap-3 text-xl font-semibold tracking-tight text-primary sm:text-2xl">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-border/60 bg-background/25 text-primary backdrop-blur">
                  <ContactIcon name="form" />
                </span>
                <span>Contact Form</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="relative flex h-full flex-col pb-8">
              <form ref={formRef} className="grid flex-1 gap-5" onSubmit={handleSubmit}>
                <div className="grid gap-2">
                  <label className="text-sm font-semibold text-foreground" htmlFor="name">
                    Name
                  </label>
                  <Input id="name" name="name" placeholder="Your name" className="h-11 text-base" required />
                </div>

                <div className="grid gap-2">
                  <label className="text-sm font-semibold text-foreground" htmlFor="email">
                    Email
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    className="h-11 text-base"
                    required
                  />
                </div>

                <div className="grid gap-2">
                  <label className="text-sm font-semibold text-foreground" htmlFor="subject">
                    Subject
                  </label>
                  <FluidDropdown
                    id="subject"
                    name="subject"
                    placeholder="Select a subject"
                    options={[
                      { value: "incubation", label: "Incubation", color: "#ef4444", icon: "incubation" },
                      { value: "events", label: "Events", color: "#f97316", icon: "events" },
                      { value: "partnerships", label: "Partnerships", color: "#22c55e", icon: "partnerships" },
                      { value: "workshops", label: "Workshops", color: "#3b82f6", icon: "workshops" },
                      { value: "general", label: "General Inquiry", color: "#a855f7", icon: "general" },
                      { value: "other", label: "Others", color: "#94a3b8", icon: "other" },
                    ]}
                  />
                </div>

                <div className="grid gap-2">
                  <label className="text-sm font-semibold text-foreground" htmlFor="message">
                    Message
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="Write your message..."
                    className="min-h-32 text-base"
                    required
                  />
                </div>

                {isSuccess && (
                  <p className="text-sm font-medium text-green-500">
                    Thank you! Your message has been sent successfully.
                  </p>
                )}

                {error && (
                  <p className="text-sm font-medium text-red-500">
                    {error}
                  </p>
                )}

                <div className="mt-auto flex">
                  <Button type="submit" className="w-full" disabled={isSubmitting}>
                    {isSubmitting ? "Sending..." : "Send Message"}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>

        <div className="mt-10 overflow-hidden rounded-lg border border-border">
          <iframe
            title="Rajalakshmi Engineering College Map"
            src="https://www.google.com/maps?q=Rajalakshmi%20Engineering%20College%20Thandalam&output=embed"
            className="h-[clamp(240px,40vh,360px)] w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
