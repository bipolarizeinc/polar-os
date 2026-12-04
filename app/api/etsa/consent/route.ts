import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { etsaRest } from "@/app/lib/etsa/data";
import { getEtsaUser } from "@/app/lib/etsa/auth";

import { ETSA_ADULT_NOTICE, ETSA_ADULT_NOTICE_ERROR } from "@/app/lib/etsa/age-attestation";

export async function POST(request: Request) {
  try {
    const store = await cookies();
    const token = store.get("etsa_access")?.value;
    if (!token) return NextResponse.json({ error: "Authentication required." }, { status: 401 });
    const body = await request.json().catch(() => null);
    if (body?.adultConfirmed !== true || body?.noticeAccepted !== true) {
      return NextResponse.json({ error: ETSA_ADULT_NOTICE_ERROR }, { status: 400 });
    }
    const user = await getEtsaUser(token);
    await etsaRest("etsa_consent_records?on_conflict=user_id,notice_version", token, {
      method: "POST",
      headers: { Prefer: "resolution=ignore-duplicates,return=representation" },
      // The existing database attempt trigger still checks the original notice version.
      body: JSON.stringify(["ETSA-DATA-1.0", ETSA_ADULT_NOTICE].map(notice_version => ({ user_id: user.id, notice_version, assessment_version: "ETSA-1.0" })))
    });
    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Consent record failed." }, { status: 400 });
  }
}
