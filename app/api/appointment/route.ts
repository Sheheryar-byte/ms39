import { NextResponse } from "next/server";
import { MS39_BRANCHES } from "@/lib/site";

export const dynamic = "force-dynamic";

/**
 * Appointment request integration point.
 * Configure BOOKING_WEBHOOK_URL (and optionally BOOKING_WEBHOOK_AUTH_HEADER) to forward requests
 * to a CRM / HIS / automation endpoint. Without it, this route reports `not_configured`
 * and the UI makes clear that nothing was sent.
 */
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid request." }, { status: 400 });
  }

  const name = String(body.name ?? "").trim().slice(0, 120);
  const phone = String(body.phone ?? "").trim().slice(0, 30);
  const branch = String(body.branch ?? "");
  const date = String(body.date ?? "").slice(0, 10);
  const message = String(body.message ?? "").trim().slice(0, 800);
  const consent = body.consent === true;

  if (name.length < 2 || !/^[+\d][\d\s\-()]{6,19}$/.test(phone) || !consent || !MS39_BRANCHES.some((b) => b.slug === branch)) {
    return NextResponse.json({ ok: false, message: "Please check the details you entered." }, { status: 422 });
  }

  const url = process.env.BOOKING_WEBHOOK_URL;
  if (!url) {
    return NextResponse.json({ ok: false, code: "not_configured" }, { status: 501 });
  }

  try {
    const headers: Record<string, string> = { "Content-Type": "application/json" };
    if (process.env.BOOKING_WEBHOOK_AUTH_HEADER) headers.Authorization = process.env.BOOKING_WEBHOOK_AUTH_HEADER;
    const res = await fetch(url, {
      method: "POST",
      headers,
      body: JSON.stringify({
        service: "MS-39 Guided Femto LASIK consultation",
        name,
        phone,
        branch,
        preferredDate: date || null,
        message: message || null,
        consent,
        submittedAt: new Date().toISOString(),
      }),
    });
    if (!res.ok) throw new Error(`Upstream ${res.status}`);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, message: "We could not submit your request. Please call or WhatsApp us." }, { status: 502 });
  }
}
