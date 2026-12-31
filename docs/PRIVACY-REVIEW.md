# Privacy policy: how it was written and what the owner must confirm

The policy is live at `/privacy-policy` (`src/components/painting/privacy-page.tsx`). It is linked from the footer and from the estimate form disclosure. It is **not** in the sitemap (kept at the 14 core pages) but is indexable.

**It is a plain-language notice written from the actual implementation. It has not been reviewed by a lawyer.** The owner should read it and have it reviewed if there is any doubt.

## What was verified in the code (2026-12-30)

| Statement on the page                                                                                              | Evidence                                                                                                                            |
| ------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------- |
| The only data collection is the estimate form                                                                      | Source scan: no other form, no newsletter, no chat, no account system                                                               |
| Required: name, phone, service. Optional: email, location, details                                                 | `estimate-form.tsx` validation                                                                                                      |
| The request also carries business name, source label, source page URL and UTM parameters                           | `src/lib/form-submit.ts` payload                                                                                                    |
| Submissions go to Formspree over HTTPS and are forwarded to the owner by email                                     | `form-submit.ts` (`https://formspree.io/f/xvkryand`); one live test accepted                                                        |
| No cookies set by the site                                                                                         | Source scan (`document.cookie` appears only in an unused UI-library sidebar component that is not imported by any page)             |
| No analytics, ad pixels, tag managers or third-party embeds                                                        | Source scan: the only external request the site code makes is the Formspree POST; fonts, photos and videos are served from the site |
| UTM values are kept in session storage (`cc_utm`) until the tab closes, only when a link carries `utm_` parameters | `captureAttribution()` in `form-submit.ts`                                                                                          |
| Hosted on Vercel                                                                                                   | Deployment architecture                                                                                                             |

## Needs owner confirmation (not asserted as fact on the page, or asserted cautiously)

1. **Contact email.** The page publishes `jackcorridor23@gmail.com` (from `site.config.json`; the legacy site and this site's footer already publish it). Confirm it is the address to use for privacy questions.
2. **How leads are contacted.** The page says "by phone or email". The legacy site used SMS and had Topline Pro consent text; the new form has no SMS consent. If the owner plans to **text** leads, add proper consent language first.
3. **Who sees the Formspree notification.** The page says Formspree forwards submissions "to us by email". Confirm the recipient inbox(es) and who has access to the Formspree dashboard.
4. **Retention.** The page states **no** retention period (none was provided). If the owner wants one, supply it, and note that Formspree keeps submissions per its own plan settings.
5. **Rights and requests.** The page only says to contact the owner with questions. It does **not** promise deletion, access or opt-out timelines. Decide whether to add any such commitment (and honor it).
6. **"We do not sell your information."** Deliberately **not** stated (it is a practice claim not provided by the owner). Add only if true.
7. **Other sharing.** The page names only Formspree and Vercel. If leads are ever shared with other tools (CRM, GoHighLevel, accounting, subcontractors), update the page **before** doing so.
8. **Terms.** There is no terms-of-service page (`legal.termsPath` is empty). Not required for launch; decide whether one is wanted.
9. **Last-updated date** ("December 30, 2026") is the date the text was written. Update it with any change.

## Keep the page accurate

Update `privacy-page.tsx` whenever analytics, a tag manager, a CRM/GoHighLevel connection, a chat widget, embedded video/maps or any cookie is added.
