export const privacyPreferenceKey = "polarpaw-optional-measurement-v1";
export const privacyChangeEvent = "polarpaw-privacy-change";
export type PrivacyChoice = "essential" | "allow";
const lifetime = 183 * 24 * 60 * 60 * 1000;

export function parsePrivacyChoice(stored: string | null, now = Date.now()): PrivacyChoice | null {
  if (!stored) return null;
  try {
    const v = JSON.parse(stored) as { choice?: unknown; expires?: unknown } | null;
    if (!v || typeof v.expires !== "number" || v.expires <= now || v.expires > now + lifetime) return null;
    return v.choice === "essential" || v.choice === "allow" ? v.choice : null;
  } catch {
    return null;
  }
}

export function encodePrivacyChoice(choice: PrivacyChoice, now = Date.now()) {
  return JSON.stringify({ choice, expires: now + lifetime });
}

const publicPaths = new Set(["/", "/about", "/contact", "/flagships", "/flagships/extraction",
  "/flagships/blueprint", "/flagships/buildout", "/flagships/funding-readiness", "/flagships/deployment",
  "/services", "/shop", "/platforms", "/divisions", "/sample-blueprint", "/etsa"]);
const privacyPages = new Set(["/privacy", "/terms", "/cookies", "/refunds", "/privacy-requests"]);

export function measuredPath(pathOrUrl: string): string | null {
  try {
    const { origin, pathname } = new URL(pathOrUrl, "https://www.polarpaw.online");
    if (origin !== "https://www.polarpaw.online" && origin !== "https://polarpaw.online") return null;
    return publicPaths.has(pathname) ? pathname : null;
  } catch {
    return null;
  }
}

export function showPrivacyControls(path: string) {
  return Boolean(measuredPath(path) || privacyPages.has(path) || path === "/intake/start" || path === "/intake/brief");
}
