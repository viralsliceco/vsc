// POST /api/project-inquiry — scoped-project inquiry from /thanks/project,
// the page shown to leads under the $2,500/mo budget floor. Validates against
// the shared Zod schema and sends an internal alert email via Resend. The
// original lead submission already landed in the sheet and the lead-alert
// email, so this does not write to the sheet.

import { NextResponse } from "next/server";
import { projectInquirySchema } from "@/lib/lead-types";
import { sendProjectInquiryEmail } from "@/lib/server/email";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = projectInquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Validation failed", details: parsed.error.flatten() },
      { status: 400 },
    );
  }

  const email = await sendProjectInquiryEmail(parsed.data, {
    submittedAt: new Date().toISOString(),
  });
  if (!email.ok) {
    console.warn("[project-inquiry] email failed", email.error);
    return NextResponse.json(
      { ok: false, error: "Could not send your message. Please email us directly." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
