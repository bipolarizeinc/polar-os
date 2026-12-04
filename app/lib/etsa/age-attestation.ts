import { etsaRest } from "./data";

export const ETSA_ADULT_NOTICE = "ETSA-DATA-18PLUS-1.0";
export const ETSA_ADULT_NOTICE_REQUIRED = "ETSA_ADULT_NOTICE_REQUIRED";
export const ETSA_ADULT_NOTICE_ERROR = "Confirm you are 18 or older and acknowledge the assessment data notice before continuing.";

export async function hasEtsaAdultNotice(token: string, userId: string) {
  const records = await etsaRest<Array<{ id: string }>>(
    `etsa_consent_records?user_id=eq.${encodeURIComponent(userId)}&notice_version=eq.${ETSA_ADULT_NOTICE}&assessment_version=eq.ETSA-1.0&select=id&limit=1`,
    token,
  );
  return records.length > 0;
}
