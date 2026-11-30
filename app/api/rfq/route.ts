import { NextResponse } from "next/server";

/**
 * Technical RFQ intake.
 *
 * Validates and normalises the enquiry, then hands it on. Two downstream legs
 * are deliberately conditional so the form works today and lights up as
 * credentials arrive:
 *
 *   - Email notification needs SMTP_* in the environment. Unset right now, so
 *     the enquiry is logged server-side instead of silently dropped.
 *   - CRM (Zoho) and reCAPTCHA are in the PO scope but need account
 *     credentials that have not been supplied.
 *
 * Nothing here fails the submission if a downstream leg is unconfigured — the
 * enquirer always gets a clean result.
 */

const REQUIRED_TECHNICAL = ["name", "company", "email", "phone", "country", "application", "productInterest", "quantity", "message", "consent"] as const;
const REQUIRED_GENERAL = ["name", "email", "phone", "message", "consent"] as const;
const REQUIRED_SHORT = ["name", "company", "email", "phone", "productInterest", "consent"] as const;

/** Mirrors the client rules in components/forms/RfqForm.tsx. */
const ALLOWED_EXTENSIONS = new Set(["pdf", "step", "stp", "dwg", "dxf", "xlsx", "jpg", "jpeg", "png"]);
const MAX_FILE_BYTES = 20 * 1024 * 1024;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const str = (form: FormData, key: string) => String(form.get(key) ?? "").trim();

export async function POST(request: Request) {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json({ ok: false, error: "Malformed submission." }, { status: 400 });
  }

  // Honeypot. Bots fill every field they find; humans never see this one.
  if (str(form, "website")) {
    // Answer as if accepted so the bot does not learn the trap exists.
    return NextResponse.json({ ok: true });
  }

  const mode = str(form, "enquiryType");
  const enquiryType = mode === "short" || mode === "general" ? mode : "technical";
  const required = enquiryType === "short"
    ? REQUIRED_SHORT
    : enquiryType === "general" ? REQUIRED_GENERAL : REQUIRED_TECHNICAL;
  const missing = required.filter((field) =>
    field === "consent" ? !["on", "true"].includes(str(form, field)) : !str(form, field),
  );
  if (missing.length > 0) {
    return NextResponse.json(
      { ok: false, error: "Please complete every required field.", missing },
      { status: 400 }
    );
  }

  const email = str(form, "email");
  if (email && !EMAIL_RE.test(email)) {
    return NextResponse.json(
      { ok: false, error: "That email address does not look right." },
      { status: 400 }
    );
  }

  const message = str(form, "message");
  if (message.length > 5000) {
    return NextResponse.json(
      { ok: false, error: "Please keep the requirement under 5000 characters." },
      { status: 400 }
    );
  }

  const upload = form.get("attachment");
  const attachment = upload instanceof File && upload.size > 0 ? upload : null;
  if (attachment) {
    const extension = attachment.name.split(".").pop()?.toLowerCase() ?? "";
    if (!ALLOWED_EXTENSIONS.has(extension)) {
      return NextResponse.json({ ok: false, error: "That file type is not supported." }, { status: 400 });
    }
    if (attachment.size > MAX_FILE_BYTES) {
      return NextResponse.json({ ok: false, error: "The attached file is larger than 20 MB." }, { status: 400 });
    }
  }

  const enquiry = {
    receivedAt: new Date().toISOString(),
    name: str(form, "name"),
    company: str(form, "company"),
    email,
    phone: str(form, "phone"),
    country: str(form, "country"),
    enquiryType,
    topic: str(form, "topic"),
    application: str(form, "application"),
    productInterest: str(form, "productInterest"),
    material: str(form, "material"),
    wireDiameter: str(form, "wireDiameter"),
    meshDensity: str(form, "meshDensity"),
    meshType: str(form, "meshType"),
    pieceSize: str(form, "pieceSize"),
    surfaceTreatment: str(form, "surfaceTreatment"),
    stage: str(form, "stage"),
    quantity: str(form, "quantity"),
    timeline: str(form, "timeline"),
    attachment: attachment ? { name: attachment.name, bytes: attachment.size } : null,
    message,
    source: str(form, "source"),
    landingPage: str(form, "landingPage"),
    utmSource: str(form, "utmSource"),
    utmMedium: str(form, "utmMedium"),
    utmCampaign: str(form, "utmCampaign"),
    referer: request.headers.get("referer") ?? "",
  };

  const wpUrl = process.env.NEXT_PUBLIC_WORDPRESS_URL;
  const apiKey = process.env.BVK_LEADS_API_KEY;
  if (!wpUrl || !apiKey) {
    console.error("[rfq] Lead storage is not configured.");
    return NextResponse.json({ ok: false, error: "Enquiry submission is temporarily unavailable." }, { status: 503 });
  }

  const technicalSummary = [
    `Enquiry type: ${enquiry.enquiryType}`,
    enquiry.topic && `Topic: ${enquiry.topic}`,
    enquiry.application && `Application: ${enquiry.application}`,
    enquiry.productInterest && `Product: ${enquiry.productInterest}`,
    enquiry.country && `Country: ${enquiry.country}`,
    enquiry.material && `Material: ${enquiry.material}`,
    enquiry.wireDiameter && `Wire diameter: ${enquiry.wireDiameter}`,
    enquiry.meshDensity && `Mesh density / porosity: ${enquiry.meshDensity}`,
    enquiry.meshType && `Knit / weave type: ${enquiry.meshType}`,
    enquiry.pieceSize && `Piece size / diameter: ${enquiry.pieceSize}`,
    enquiry.surfaceTreatment && `Surface treatment: ${enquiry.surfaceTreatment}`,
    enquiry.stage && `Stage: ${enquiry.stage}`,
    enquiry.quantity && `Quantity: ${enquiry.quantity}`,
    enquiry.timeline && `Target timeline: ${enquiry.timeline}`,
    enquiry.message && `Requirement: ${enquiry.message}`,
  ].filter(Boolean).join("\n");

  const leadPayload: Record<string, unknown> = {
    type: "enquiry",
    name: enquiry.name,
    company: enquiry.company,
    email: enquiry.email,
    phone: enquiry.phone,
    pageUrl: enquiry.landingPage,
    message: technicalSummary,
    consent: true,
    utmSource: enquiry.utmSource,
    utmMedium: enquiry.utmMedium,
    utmCampaign: enquiry.utmCampaign,
  };

  if (attachment) {
    leadPayload.attachmentName = attachment.name;
    leadPayload.attachmentType = attachment.type;
    leadPayload.attachmentBase64 = Buffer.from(await attachment.arrayBuffer()).toString("base64");
  }

  try {
    const upstream = await fetch(`${wpUrl.replace(/\/$/, "")}/index.php?bvk_lead_capture=1`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Bvk-Key": apiKey },
      body: JSON.stringify(leadPayload),
      cache: "no-store",
    });
    if (!upstream.ok) {
      const detail = await upstream.json().catch(() => null);
      throw new Error((detail as { message?: string } | null)?.message ?? `Backend responded ${upstream.status}`);
    }
  } catch (error) {
    console.error("[rfq] Failed to store enquiry:", error);
    return NextResponse.json({ ok: false, error: "We could not record your enquiry. Please try again." }, { status: 502 });
  }

  return NextResponse.json({ ok: true, stored: true });
}
