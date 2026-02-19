import { NextRequest, NextResponse } from "next/server";
import { contactSchema } from "@/lib/validation";
import { rateLimit } from "@/lib/rate-limit";

function getIP(req: NextRequest): string {
  return (
    req.headers.get("x-forwarded-for")?.split(",")[0].trim() ??
    req.headers.get("x-real-ip") ??
    "unknown"
  );
}

export async function POST(req: NextRequest) {
  // Rate limiting: max 5 requests per IP per minute
  const ip = getIP(req);
  const { success, remaining } = rateLimit(ip, 5, 60_000);

  if (!success) {
    return NextResponse.json(
      { error: "Too many requests. Please wait a moment and try again." },
      {
        status: 429,
        headers: {
          "Retry-After": "60",
          "X-RateLimit-Remaining": "0",
        },
      }
    );
  }

  // Parse body
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON body." },
      { status: 400 }
    );
  }

  // Validate with Zod
  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const errors = parsed.error.flatten().fieldErrors;
    return NextResponse.json(
      { error: "Validation failed.", details: errors },
      { status: 422 }
    );
  }

  const { name, email, message } = parsed.data;

  // Log the message (MVP — replace with email service in production)
  console.log("[Contact Form Submission]", {
    name,
    email,
    message: message.slice(0, 100),
    timestamp: new Date().toISOString(),
    ip,
  });

  // In production, send email via Resend or SendGrid:
  // await resend.emails.send({ from: '...', to: '...', subject: `...`, html: `...` })

  return NextResponse.json(
    { success: true, message: "Message received. Thank you!" },
    {
      status: 200,
      headers: { "X-RateLimit-Remaining": String(remaining) },
    }
  );
}
