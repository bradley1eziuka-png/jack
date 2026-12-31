// ───────────────────────────────────────────────────────────────────────────
// Estimate form delivery. Provider is chosen in site.config.json → form.
//
//   formspree    POST to https://formspree.io/f/<formspreeId>
//   ghl-webhook  POST JSON to a GoHighLevel workflow "Inbound Webhook" URL
//   demo         not connected — NEVER reports success
//
// Success is returned only when the receiving service answers 2xx. Network
// failures, CORS blocks, and non-2xx answers all return { status: "error" }.
// No secrets live here: a Formspree ID and a GHL inbound-webhook URL are
// public form endpoints by design (private API keys must never go in this file).
// ───────────────────────────────────────────────────────────────────────────
import { siteConfig } from "@/config";
import { BUSINESS_LEGAL_NAME } from "./site-config";

export type EstimateValues = {
  name: string;
  phone: string;
  email: string;
  service: string;
  location: string;
  details: string;
};

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const;
const UTM_STORAGE_KEY = "cc_utm";

// Remember UTM parameters from the first page of the visit, so a lead who lands
// on a service page and then reaches the form on the homepage is still attributed.
export function captureAttribution() {
  if (typeof window === "undefined") return;
  try {
    const params = new URLSearchParams(window.location.search);
    const found: Record<string, string> = {};
    for (const k of UTM_KEYS) {
      const v = params.get(k);
      if (v) found[k] = v.slice(0, 200);
    }
    if (Object.keys(found).length) sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(found));
  } catch {
    /* storage unavailable (private mode): attribution is best-effort */
  }
}

function readAttribution(): Record<string, string> {
  if (typeof window === "undefined") return {};
  captureAttribution();
  try {
    const raw = sessionStorage.getItem(UTM_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Record<string, string>) : {};
  } catch {
    return {};
  }
}

export type SubmitResult =
  { status: "success" } | { status: "demo" } | { status: "error"; message: string };

const { provider, formspreeId, webhookUrl } = siteConfig.form;

function providerConfigured() {
  if (provider === "formspree") return /^[A-Za-z0-9_-]+$/.test(formspreeId);
  if (provider === "ghl-webhook") return /^https:\/\//i.test(webhookUrl);
  return false;
}

export const FORM_IS_LIVE = providerConfigured();
export const FORM_IS_DEMO = !FORM_IS_LIVE;

const GENERIC_ERROR = "We couldn't send your request.";

export async function submitEstimate(
  values: EstimateValues,
  honeypot: string,
): Promise<SubmitResult> {
  if (honeypot) return { status: "error", message: GENERIC_ERROR }; // bot filled the hidden field
  if (FORM_IS_DEMO) return { status: "demo" };

  // Field names are descriptive because Formspree shows them as the labels in
  // the notification email. "email" must keep that exact name: Formspree uses
  // it as the reply-to address. Email is only sent when filled in.
  const email = values.email.trim();
  const common = {
    name: values.name.trim(),
    phone: values.phone.trim(),
    ...(email ? { email } : {}),
    service: values.service,
    project_location: values.location.trim() || "Not provided",
    project_details: values.details.trim() || "Not provided",
    business: BUSINESS_LEGAL_NAME,
    submission_source: "Website Estimate Request",
    source_page_url:
      typeof window !== "undefined"
        ? window.location.origin + window.location.pathname + window.location.search
        : "",
    ...readAttribution(),
  };

  try {
    let res: Response;
    if (provider === "formspree") {
      res = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...common,
          _subject: `New Website Estimate Request - ${BUSINESS_LEGAL_NAME}`,
        }),
      });
    } else {
      res = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          first_name: common.name,
          phone: common.phone,
          email: common.email,
          service_needed: common.service,
          project_location: common.project_location,
          message: common.project_details,
          source: common.submission_source,
          business: common.business,
          page: common.source_page_url,
        }),
      });
    }
    if (res.ok) {
      // Formspree answers 200 {"ok":true}; reject an explicit {"ok":false} or errors.
      if (provider === "formspree") {
        const body = (await res.json().catch(() => null)) as {
          ok?: boolean;
          errors?: unknown;
        } | null;
        if (body && (body.ok === false || body.errors)) {
          return { status: "error", message: GENERIC_ERROR };
        }
      }
      return { status: "success" };
    }
    return { status: "error", message: GENERIC_ERROR };
  } catch {
    return { status: "error", message: GENERIC_ERROR };
  }
}
