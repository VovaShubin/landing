(() => {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const header = document.querySelector("[data-elevate]");
  const onScroll = () => {
    if (!header) return;
    header.classList.toggle("is-elevated", window.scrollY > 6);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const burger = document.querySelector(".burger");
  const mobileMenu = document.querySelector(".mobile-menu");
  const setMenu = (open) => {
    if (!burger || !mobileMenu) return;
    burger.setAttribute("aria-expanded", open ? "true" : "false");
    mobileMenu.hidden = !open;
    document.body.style.overflow = open ? "hidden" : "";
  };
  if (burger && mobileMenu) {
    burger.addEventListener("click", () => {
      const open = burger.getAttribute("aria-expanded") !== "true";
      setMenu(open);
    });
    mobileMenu.addEventListener("click", (e) => {
      const a = e.target && e.target.closest ? e.target.closest("a") : null;
      if (a) setMenu(false);
    });
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") setMenu(false);
    });
  }

  const UTM_KEYS = [
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_term",
    "utm_content",
    "gclid",
    "fbclid",
    "msclkid",
  ];

  const getParamsFromUrl = () => {
    const url = new URL(window.location.href);
    const out = {};
    for (const k of UTM_KEYS) {
      const v = url.searchParams.get(k);
      if (v) out[k] = v;
    }
    return out;
  };

  const readStoredParams = () => {
    try {
      const raw = localStorage.getItem("atlas_lp_params");
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") return {};
      return parsed;
    } catch {
      return {};
    }
  };

  const writeStoredParams = (params) => {
    try {
      localStorage.setItem("atlas_lp_params", JSON.stringify(params));
    } catch {
      // ignore
    }
  };

  const mergeParams = (a, b) => {
    const out = { ...a };
    for (const [k, v] of Object.entries(b)) {
      if (v && typeof v === "string") out[k] = v;
    }
    return out;
  };

  const urlParams = getParamsFromUrl();
  const storedParams = readStoredParams();
  const params = mergeParams(storedParams, urlParams);
  if (Object.keys(params).length) writeStoredParams(params);

  const appendParamsToHref = (href) => {
    if (!href) return href;
    if (href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) return href;
    let u;
    try {
      u = new URL(href, window.location.href);
    } catch {
      return href;
    }
    for (const [k, v] of Object.entries(params)) {
      if (!u.searchParams.get(k)) u.searchParams.set(k, v);
    }
    return u.toString();
  };

  const ctas = Array.from(document.querySelectorAll("a.js-cta"));
  for (const a of ctas) {
    a.href = appendParamsToHref(a.getAttribute("href"));
  }

  const track = (eventName, data) => {
    try {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: eventName, ...data });
    } catch {
      // ignore
    }
  };

  for (const a of ctas) {
    a.addEventListener("click", () => {
      const cta = a.getAttribute("data-cta") || "unknown";
      track("atlas_lp_click", { cta, href: a.href });
    });
  }
})();

