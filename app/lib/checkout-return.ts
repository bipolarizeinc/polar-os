import "server-only";
import { commerceCheckoutConfigured, paidServiceOffer } from "./commerce";
import { getServiceOffer } from "./service-catalog";
import { getStripe } from "./stripe";

type ReturnQuery = { offer?: string | string[]; session_id?: string | string[] };

export async function verifyCheckoutReturn(query: ReturnQuery) {
  const offer = typeof query.offer === "string" ? getServiceOffer(query.offer) : undefined;
  const id = query.session_id;
  if (!offer || typeof id !== "string" || !/^cs_live_[a-zA-Z0-9]+$/.test(id)) {
    return { offer, paid: false };
  }
  try {
    if (commerceCheckoutConfigured()) {
      const session = await getStripe().checkout.sessions.retrieve(id);
      if (session.id === id && session.livemode && paidServiceOffer(session)?.slug === offer.slug) {
        return { offer, paid: true };
      }
    }
  } catch { /* A return URL or provider error never proves payment. */ }
  return { offer, paid: false };
}
