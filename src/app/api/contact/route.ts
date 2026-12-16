import { NextResponse } from "next/server";
import { validateContactInput } from "@/lib/contact";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX_REQUESTS = 5;

const ipRequestLog = new Map<string, number[]>();

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  return "unknown";
}

function isRateLimited(ip: string, now: number): boolean {
  const cutoff = now - RATE_LIMIT_WINDOW_MS;
  const existing = ipRequestLog.get(ip) ?? [];
  const recent = existing.filter((ts) => ts > cutoff);

  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipRequestLog.set(ip, recent);
    return true;
  }

  recent.push(now);
  ipRequestLog.set(ip, recent);

  // Prevent unbounded memory growth across long-lived processes
  if (ipRequestLog.size > 1000) {
    for (const [key, timestamps] of ipRequestLog.entries()) {
      const valid = timestamps.filter((ts) => ts > cutoff);
      if (valid.length === 0) {
        ipRequestLog.delete(key);
      } else {
        ipRequestLog.set(key, valid);
      }
    }
  }

  return false;
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { status: "invalid_json", message: "Malformed JSON request body." },
      { status: 400 },
    );
  }

  const validation = validateContactInput(body);
  if (!validation.valid) {
    return NextResponse.json(
      { status: "validation_error", errors: validation.errors },
      { status: 400 },
    );
  }

  const { data } = validation;

  // Silent honeypot drop: bots filling hidden `website` field get 200 without forwarding
  if (data.website.length > 0) {
    return NextResponse.json(
      { status: "accepted", message: "Enquiry received." },
      { status: 200 },
    );
  }

  const clientIp = getClientIp(request);
  if (isRateLimited(clientIp, Date.now())) {
    return NextResponse.json(
      {
        status: "rate_limited",
        message:
          "Too many enquiries sent recently. Please wait a few minutes or email us directly.",
      },
      { status: 429 },
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const contactToEmail = process.env.CONTACT_TO_EMAIL;
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;

  if (resendApiKey && contactToEmail) {
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL || "ORBiS Studio <onboarding@resend.dev>";

    const textBody = [
      `New ORBiS Studio Enquiry`,
      `========================`,
      `Name:     ${data.fullName}`,
      `Email:    ${data.email}`,
      `Company:  ${data.company || "—"}`,
      `Service:  ${data.service}`,
      `Budget:   ${data.budget}`,
      `Timeline: ${data.timeline}`,
      ``,
      `Project Details:`,
      data.details,
    ].join("\n");

    try {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [contactToEmail],
          reply_to: data.email,
          subject: `[ORBiS Enquiry] ${data.service} — ${data.fullName}`,
          text: textBody,
        }),
      });

      if (!resendRes.ok) {
        return NextResponse.json(
          {
            status: "delivery_error",
            message:
              "We could not deliver your enquiry at the moment. Please try again or email us directly.",
          },
          { status: 502 },
        );
      }

      return NextResponse.json(
        {
          status: "sent",
          message: "Your enquiry has been sent. We will respond within one business day.",
        },
        { status: 200 },
      );
    } catch {
      return NextResponse.json(
        {
          status: "delivery_error",
          message:
            "We could not reach the mail service. Please try again or email us directly.",
        },
        { status: 502 },
      );
    }
  }

  if (webhookUrl) {
    try {
      const webhookRes = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "orbis-contact-form",
          submittedAt: new Date().toISOString(),
          enquiry: {
            fullName: data.fullName,
            email: data.email,
            company: data.company || null,
            service: data.service,
            budget: data.budget,
            timeline: data.timeline,
            details: data.details,
          },
        }),
      });

      if (!webhookRes.ok) {
        return NextResponse.json(
          {
            status: "delivery_error",
            message:
              "We could not deliver your enquiry at the moment. Please try again or email us directly.",
          },
          { status: 502 },
        );
      }

      return NextResponse.json(
        {
          status: "sent",
          message: "Your enquiry has been sent. We will respond within one business day.",
        },
        { status: 200 },
      );
    } catch {
      return NextResponse.json(
        {
          status: "delivery_error",
          message:
            "We could not reach the enquiry endpoint. Please try again or email us directly.",
        },
        { status: 502 },
      );
    }
  }

  return NextResponse.json(
    {
      status: "unconfigured",
      message: "Direct enquiry delivery is not configured on this server yet.",
    },
    { status: 503 },
  );
}
