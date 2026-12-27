/* =====================================================================
   SanDiego.S.O.S.A — Public Doorway · data.js
   Single editable source of truth for destinations and future releases.
   NEW DRAFT v0.1.0-preview — created 2026-12-26. PRIVATE PREVIEW; NOT PUBLISHED.
   index.html + app.js + styles.css render everything from this file.

   HOW TO EDIT
   - Edit only the JSON object below (between "window.SOSA_HUB_DATA =" and the final ";").
   - Keep it strict JSON: double quotes, no trailing commas, no comments inside the object.
   - Destinations: id, kicker, label, desc, href, cta, state, verified, lastStatus, (note)
   - Releases:     id, kind, title, (byline), state, status, desc, note, (href)

   STATES
   - destinations
       "live"             -> shown in the main Destinations list
       "approved-preview" -> verified, but shown ONLY with ?preview=secondary in the URL
       "upcoming"         -> rendered as a non-clickable "In the works" row (href must be "")
       "hidden"           -> never rendered
   - releases
       "upcoming"         -> "In the works" card; no link, no button
       "live"             -> link card, ONLY when a verified https:// href exists
       "approved-preview" -> same as live, shown only with ?preview=secondary
       "hidden"           -> never rendered

   RULES
   - live / approved-preview / upcoming destinations need href "" (upcoming) or an https:// or mailto: href.
   - Never add Drive/Google Docs/HQ links, private project files, credentials, tracking URLs,
     shorteners, or unverified/upcoming releases presented as purchasable.
   - After changing any href: re-run `python verify_links.py` and `node qa_linkhub.mjs`.
   ===================================================================== */
window.SOSA_HUB_DATA = {
  "meta": {
    "name": "SanDiego.S.O.S.A",
    "expansion": "Soul Of Sacred Authority",
    "version": "0.1.0",
    "updated": "2026-12-26",
    "verified": "2026-12-26",
    "statusLabel": "SanDiego.S.O.S.A - Soul Of Sacred Authority",
    "hubUrl": "https://dialogueos.github.io/sosa/",
    "hubUrlNote": "Public hub URL set at publication 2026-12-26: https://dialogueos.github.io/sosa/"
  },
  "profile": {
    "displayName": "SanDiego.S.O.S.A",
    "expansion": "Soul Of Sacred Authority",
    "intro": "Art, music, writing, discipline, and the long practice of building deliberately.",
    "introStatus": "NEW DRAFT — owner review required"
  },
  "destinations": [
    {
      "id": "nyo",
      "kicker": "Educational resource",
      "label": "The New York Open",
      "desc": "Market education, chart study, and original notes on price action. Education only — no profit promise.",
      "href": "https://www.taylordsolutions.org/the-new-york-open",
      "cta": "Visit The New York Open",
      "state": "live",
      "verified": "2026-12-26",
      "lastStatus": 200,
      "finalUrl": "https://www.taylordsolutions.org/the-new-york-open"
    },
    {
      "id": "newsletter",
      "kicker": "Newsletter",
      "label": "The New York Open Newsletter",
      "desc": "The original newsletter by Shannon Taylor. Read the latest issues and subscribe on Substack.",
      "href": "https://newyorkopen.substack.com/",
      "cta": "Read and subscribe",
      "state": "live",
      "verified": "2026-12-26",
      "lastStatus": 200,
      "finalUrl": "https://newyorkopen.substack.com/"
    },
    {
      "id": "course",
      "kicker": "Free course",
      "label": "The New York Open Course",
      "desc": "Free education on price action and chart reading. Education only — no profit promise.",
      "href": "https://dialogueos.github.io/new-york-open/course/The_New_York_Open_Course.html",
      "cta": "Start the free course",
      "state": "live",
      "verified": "2026-12-26",
      "lastStatus": 200,
      "finalUrl": "https://dialogueos.github.io/new-york-open/course/The_New_York_Open_Course.html"
    },
    {
      "id": "taylord",
      "kicker": "Professional",
      "label": "TaylorD Solutions",
      "desc": "Real estate and business operations — the professional company.",
      "href": "https://www.taylordsolutions.org/",
      "cta": "Visit TaylorD Solutions",
      "state": "live",
      "verified": "2026-12-26",
      "lastStatus": 200,
      "finalUrl": "https://www.taylordsolutions.org/"
    },
    {
      "id": "inquiries",
      "kicker": "Business",
      "label": "Business Inquiries",
      "desc": "Professional and business questions: admin@taylordsolutions.org",
      "href": "mailto:admin@taylordsolutions.org",
      "cta": "Write to admin@taylordsolutions.org",
      "state": "live",
      "verified": "2026-12-26",
      "lastStatus": "mailto-syntax-ok",
      "finalUrl": "mailto:admin@taylordsolutions.org"
    },
    {
      "id": "opportunities",
      "kicker": "Preview · TaylorD",
      "label": "Real Estate Opportunities",
      "desc": "Discuss a property or business opportunity with TaylorD Solutions.",
      "href": "https://www.taylordsolutions.org/opportunities",
      "cta": "Visit the opportunities page",
      "state": "approved-preview",
      "verified": "2026-12-26",
      "lastStatus": 200,
      "finalUrl": "https://www.taylordsolutions.org/opportunities",
      "note": "Verified, secondary. Not in the top-five list; appears only with ?preview=secondary pending owner selection."
    },
    {
      "id": "commercial-collections",
      "kicker": "Preview · TaylorD",
      "label": "Commercial Collections",
      "desc": "Commercial collections for unpaid B2B invoices — a TaylorD Solutions service page.",
      "href": "https://www.taylordsolutions.org/commercial-collections",
      "cta": "Visit the commercial collections page",
      "state": "approved-preview",
      "verified": "2026-12-26",
      "lastStatus": 200,
      "finalUrl": "https://www.taylordsolutions.org/commercial-collections",
      "note": "Verified, secondary. Firm/role boundary wording on that page must be confirmed before any inclusion here."
    },
    {
      "id": "platform",
      "kicker": "Preview · NYO",
      "label": "The New York Open — Member Platform",
      "desc": "The New York Open member platform page.",
      "href": "https://dialogueos.github.io/new-york-open/platform/",
      "cta": "Open the member platform page",
      "state": "approved-preview",
      "verified": "2026-12-26",
      "lastStatus": 200,
      "finalUrl": "https://dialogueos.github.io/new-york-open/platform/",
      "note": "Verified, secondary. Page title: 'The New York Open - Member Platform'. No pricing or product claim made here."
    },
    {
      "id": "showroom",
      "kicker": "Hidden",
      "label": "Showroom",
      "desc": "TaylorD virtual showroom.",
      "href": "https://www.taylordsolutions.org/showroom",
      "cta": "",
      "state": "hidden",
      "verified": "2026-12-26",
      "lastStatus": 200,
      "finalUrl": "https://headless-qdlqmyfrtyc-sd6190304-1409.wix-site-host.com/",
      "note": "Resolves (2026-12-26) 200 to a Wix-hosted noindex URL. Relevance on the personal doorway unconfirmed — hidden."
    },
    {
      "id": "tour",
      "kicker": "Hidden",
      "label": "Virtual Showroom Tour",
      "desc": "TaylorD virtual showroom tour.",
      "href": "https://www.taylordsolutions.org/tour",
      "cta": "",
      "state": "hidden",
      "verified": "2026-12-26",
      "lastStatus": 200,
      "finalUrl": "https://headless-qdlqmyfrtyc-sd6190304-1409.wix-site-host.com/tour/index.html",
      "note": "Resolves (2026-12-26) through redirect to a Wix-hosted noindex URL. Hidden."
    }
  ],
  "releases": [
    {
      "id": "ptsd-album",
      "kind": "Album",
      "title": "PTSD — Painting the Sky Dark",
      "state": "upcoming",
      "status": "In the works",
      "desc": "Original music and artwork in progress.",
      "note": "No release date confirmed. Not available for streaming, purchase, or pre-order.",
      "href": ""
    },
    {
      "id": "deliberate-book",
      "kind": "Book",
      "title": "DELIBERATE",
      "byline": "by Shannon Taylor",
      "state": "upcoming",
      "status": "In the works",
      "desc": "Nonfiction book in development.",
      "note": "Not published. No release date or pre-order.",
      "href": ""
    },
    {
      "id": "films",
      "kind": "Film",
      "title": "Films & Screenplays",
      "state": "upcoming",
      "status": "In the works",
      "desc": "Original short films and screenplays in development.",
      "note": "Nothing released. No public screening, festival, or distribution confirmed.",
      "href": ""
    },
    {
      "id": "sharks-ip",
      "kind": "Fiction IP",
      "title": "The Sharks",
      "state": "hidden",
      "status": "Hidden",
      "desc": "Separate fictional universe — novel, screen, and graphic IP.",
      "note": "Hidden: separate IP lane with no verified public link. Not part of this doorway.",
      "href": ""
    }
  ]
};
