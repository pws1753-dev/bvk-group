import { NextResponse } from "next/server";

/**
 * Lead intake for gated downloads (and, going forward, any other lead type).
 * Forwards to the WordPress "BVK Download Leads" plugin so every lead is
 * manageable from wp-admin. Mirrors the "never fail the visitor" approach in
 * app/api/rfq/route.ts: once the fields are valid, the visitor always gets a
 * clean result even if the backend call fails — the download still proceeds,
 * and the miss is only logged server-side.
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const str = (value: unknown) => String(value ?? "").trim();

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Malformed submission." }, { status: 400 });
  }

  const email = str(body.email);
  const phone = str(body.phone);
  const name = str(body.name);
  const company = str(body.company);
  const consent = body.consent === true;

  if (!name || !company || !consent) {
    return NextResponse.json({ ok: false, error: "Name, company and privacy consent are required." }, { status: 400 });
  }
  if (!email || !EMAIL_RE.test(email)) {
    return NextResponse.json({ ok: false, error: "A valid email address is required." }, { status: 400 });
  }
  if (!phone) {
    return NextResponse.json({ ok: false, error: "A phone number is required." }, { status: 400 });
  }

  const wpUrl = process.env.NEXT_PUBLIC_WORDPRESS_URL;
  const apiKey = process.env.BVK_LEADS_API_KEY;

  const payload = {
    type: body.type === "enquiry" ? "enquiry" : "download",
    name,
    company,
    email,
    phone,
    documentTitle: str(body.documentTitle),
    documentUrl: str(body.documentUrl),
    pageUrl: str(body.pageUrl),
    message: str(body.message),
    consent: true,
    utmSource: str(body.utmSource),
    utmMedium: str(body.utmMedium),
    utmCampaign: str(body.utmCampaign),
  };

  if (!wpUrl || !apiKey) {
    console.error("[leads] Lead storage is not configured.");
    return NextResponse.json({ ok: false, error: "Document access is temporarily unavailable." }, { status: 503 });
  }

  try {
    const upstream = await fetch(`${wpUrl.replace(/\/$/, "")}/index.php?bvk_lead_capture=1`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Bvk-Key": apiKey },
      body: JSON.stringify(payload),
      cache: "no-store",
    });

    if (!upstream.ok) {
      const detail = await upstream.json().catch(() => null);
      throw new Error((detail as { message?: string } | null)?.message ?? `Backend responded ${upstream.status}`);
    }

    return NextResponse.json({ ok: true, stored: true });
  } catch (err) {
    console.error("[leads] Failed to store lead in WordPress:", err);
    return NextResponse.json({ ok: false, error: "We could not record your details. Please try again." }, { status: 502 });
  }
}
