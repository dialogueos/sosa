/* =====================================================================
   SanDiego.S.O.S.A — Public Doorway · app.js
   Renders window.SOSA_HUB_DATA (data.js) into index.html.
   NEW DRAFT 2026-12-26. No dependencies, no network calls, no cookies.
   Text is written with textContent only (never innerHTML).
   ===================================================================== */
(function () {
  "use strict";

  var data = window.SOSA_HUB_DATA;
  var doc = document;

  function byId(id) {
    return doc.getElementById(id);
  }

  function el(tag, className, text) {
    var node = doc.createElement(tag);
    if (className) {
      node.className = className;
    }
    if (text !== undefined && text !== null) {
      node.textContent = text;
    }
    return node;
  }

  function isHttps(href) {
    return typeof href === "string" && /^https:\/\/[^\s]+$/i.test(href);
  }

  function isMailto(href) {
    return typeof href === "string" && /^mailto:[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(href);
  }

  function isSafeHref(href) {
    return isHttps(href) || isMailto(href);
  }

  /* Secondary links appear only when the page is opened with ?preview=secondary
     (or ?preview=all). Default view = the curated top list only. */
  function previewMode() {
    return /[?&]preview=(secondary|all)(?:&|#|$)/.test(window.location.search || "");
  }

  function two(n) {
    return n < 10 ? "0" + n : String(n);
  }

  /* "2026-12-26" -> "26 Dec 2026" (pure string formatting; no timezone math) */
  function formatDate(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || ""));
    if (!m) {
      return String(iso || "");
    }
    var months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    var mi = parseInt(m[2], 10) - 1;
    return parseInt(m[3], 10) + " " + (months[mi] || m[2]) + " " + m[1];
  }

  function fillMeta() {
    var meta = data.meta || {};
    var i;
    var verified = doc.querySelectorAll("[data-verified]");
    for (i = 0; i < verified.length; i++) {
      verified[i].textContent = formatDate(meta.verified);
    }
    var versions = doc.querySelectorAll("[data-version]");
    for (i = 0; i < versions.length; i++) {
      versions[i].textContent = meta.version || "";
    }
    var bar = doc.querySelector(".preview-bar");
    if (bar && meta.statusLabel) {
      bar.textContent = meta.statusLabel;
    }
  }

  function buildDestCard(d, index) {
    var interactive = (d.state === "live" || d.state === "approved-preview") && isSafeHref(d.href);
    var card;
    if (interactive) {
      card = el("a", "link-card");
      card.setAttribute("href", d.href);
    } else {
      /* "upcoming" / "hidden" or any invalid href: never a clickable link */
      card = el("div", "link-card link-card--static");
    }

    var num = el("span", "link-num", two(index + 1));
    num.setAttribute("aria-hidden", "true");
    card.appendChild(num);

    var body = el("span", "link-body");
    var kicker = el("span", "link-kicker", d.kicker || "");
    if (d.state === "approved-preview") {
      kicker.appendChild(el("span", "chip", "More"));
    }
    if (!interactive) {
      kicker.appendChild(el("span", "chip", d.state === "upcoming" ? "In the works" : "Unlinked"));
    }
    body.appendChild(kicker);
    body.appendChild(el("span", "link-label", d.label || ""));
    if (d.desc) {
      body.appendChild(el("span", "link-desc", d.desc));
    }
    card.appendChild(body);

    if (interactive) {
      var arrow = el("span", "link-arrow", isMailto(d.href) ? "\u2192" : "\u2197");
      arrow.setAttribute("aria-hidden", "true");
      card.appendChild(arrow);
    }

    var li = el("li");
    li.appendChild(card);
    return li;
  }

  function renderDestinations() {
    var primary = byId("primary-links");
    var secondarySection = byId("secondary-section");
    var secondary = byId("secondary-links");
    var list = (data.destinations || []).filter(function (d) {
      return d && typeof d === "object";
    });

    /* "hidden" (and any unknown state) is never rendered. */
    var live = list.filter(function (d) {
      return d.state === "live";
    });
    var upcoming = list.filter(function (d) {
      return d.state === "upcoming";
    });
    var secondaryItems = list.filter(function (d) {
      return d.state === "approved-preview";
    });

    primary.textContent = "";
    var i;
    for (i = 0; i < live.length; i++) {
      primary.appendChild(buildDestCard(live[i], i));
    }
    for (i = 0; i < upcoming.length; i++) {
      primary.appendChild(buildDestCard(upcoming[i], live.length + i));
    }

    if (live.length === 0 && upcoming.length === 0) {
      showLoadError("No live destinations are listed in data.js yet. Nothing is shown rather than showing an unverified link.");
      return;
    }

    if (previewMode() && secondaryItems.length > 0) {
      secondary.textContent = "";
      for (i = 0; i < secondaryItems.length; i++) {
        secondary.appendChild(buildDestCard(secondaryItems[i], i));
      }
      secondarySection.hidden = false;
    } else {
      secondary.textContent = "";
      secondarySection.hidden = true;
    }
  }

  function renderReleases() {
    var listEl = byId("release-list");
    var section = byId("in-the-works");
    var preview = previewMode();
    var items = (data.releases || []).filter(function (r) {
      return r && typeof r === "object" && r.state !== "hidden";
    });

    listEl.textContent = "";
    var shown = 0;

    items.forEach(function (r) {
      if (r.state === "approved-preview" && !preview) {
        return;
      }
      /* A release is a link ONLY when it is live/approved-preview AND has a verified https href. */
      var isLink = (r.state === "live" || r.state === "approved-preview") && isHttps(r.href);
      var li = el("li");
      var card = el(isLink ? "a" : "article", isLink ? "release-card release-card--link" : "release-card");
      if (isLink) {
        card.setAttribute("href", r.href);
      } else {
        /* make the non-interactive state explicit for assistive tech */
        card.setAttribute("aria-label", (r.title || "Project") + " — " + (r.status || "In the works"));
      }

      var top = el("div", "release-top");
      top.appendChild(el("span", "release-kind", r.kind || "Project"));
      var statusText = r.status || (isLink ? "Live" : "In the works");
      top.appendChild(el("span", "release-status", statusText));
      card.appendChild(top);

      var title = el("h3", "release-title", r.title || "");
      if (r.byline) {
        title.appendChild(el("span", "release-byline", r.byline));
      }
      card.appendChild(title);

      if (r.desc) {
        card.appendChild(el("p", "release-desc", r.desc));
      }
      if (r.note) {
        card.appendChild(el("p", "release-note", r.note));
      }
      li.appendChild(card);
      listEl.appendChild(li);
      shown += 1;
    });

    if (shown === 0) {
      section.hidden = true;
    }
  }

  function showLoadError(message) {
    var box = byId("load-error");
    var primary = byId("primary-links");
    if (primary) {
      primary.textContent = "";
    }
    if (box) {
      box.textContent = message;
      box.hidden = false;
    }
  }

  function boot() {
    if (!data || typeof data !== "object" || !Array.isArray(data.destinations) || !Array.isArray(data.releases)) {
      showLoadError("Link data could not be loaded. Keep data.js in the same folder as index.html, then reload.");
      return;
    }
    fillMeta();
    renderDestinations();
    renderReleases();
  }

  try {
    if (doc.readyState === "loading") {
      doc.addEventListener("DOMContentLoaded", boot);
    } else {
      boot();
    }
  } catch (err) {
    showLoadError("This page hit an unexpected error while drawing the list. Reload the page; if it persists, check data.js.");
  }
})();
