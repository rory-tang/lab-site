(function () {
  const cfg = Object.assign(
    {
      domain: "auto",
      fallbackDomain: "lab.example.com",
      brandName: "auto",
      brandTag: "auto",
      eyebrowPrefix: "SANDBOX",
      operator: "auto",
      footerOwner: "auto",
      footerNote: "Personal Engineering Lab"
    },
    window.SITE_CONFIG || {}
  );

  function isIpOrLocal(host) {
    if (!host) return true;
    const h = host.toLowerCase();
    if (h === "localhost" || h.endsWith(".local")) return true;
    if (/^\d{1,3}(\.\d{1,3}){3}$/.test(h)) return true;
    if (h.includes(":")) return true;
    return !h.includes(".");
  }

  function resolveDomain() {
    if (cfg.domain && cfg.domain !== "auto") {
      return String(cfg.domain).trim().toLowerCase();
    }
    const host = (window.location && window.location.hostname) || "";
    if (!isIpOrLocal(host)) {
      return host.toLowerCase();
    }
    return String(cfg.fallbackDomain || "lab.example.com").trim().toLowerCase();
  }

  const domain = resolveDomain();
  const parts = domain.split(".").filter(Boolean);

  let derivedTag = "lab";
  let derivedRootDomain = domain;
  let derivedBrandName = parts[0] || "dev";

  if (parts.length >= 3) {
    derivedTag = parts[0];
    derivedRootDomain = parts.slice(1).join(".");
    derivedBrandName = parts[1];
  } else if (parts.length === 2) {
    derivedTag = "lab";
    derivedRootDomain = domain;
    derivedBrandName = parts[0];
  }

  const brandName = cfg.brandName && cfg.brandName !== "auto" ? cfg.brandName : derivedBrandName;
  const brandTag = cfg.brandTag && cfg.brandTag !== "auto" ? cfg.brandTag : derivedTag;
  const brandFull = brandName + "::" + brandTag;
  const operator = cfg.operator && cfg.operator !== "auto" ? cfg.operator : brandName;
  const footerOwner = cfg.footerOwner && cfg.footerOwner !== "auto" ? cfg.footerOwner : derivedRootDomain;
  const eyebrowPrefix = cfg.eyebrowPrefix || "SANDBOX";
  const year = String(new Date().getUTCFullYear());

  const SITE = {
    domain: domain,
    rootDomain: derivedRootDomain,
    brandName: brandName,
    brandTag: brandTag,
    brandFull: brandFull,
    operator: operator,
    eyebrow: eyebrowPrefix + " // " + domain.toUpperCase(),
    footerOwner: footerOwner,
    footerNote: cfg.footerNote || "Personal Engineering Lab",
    year: year
  };

  window.SITE = SITE;

  const textMap = {
    "brand-name": SITE.brandName,
    "brand-tag": SITE.brandTag,
    "domain": SITE.domain,
    "eyebrow": SITE.eyebrow,
    "term-title": "zsh — " + SITE.operator + "@" + SITE.brandTag + ":~",
    "term-prompt": "guest@" + SITE.brandTag + ":~$",
    "footer-owner": SITE.footerOwner,
    "footer-note": SITE.footerNote,
    "year": SITE.year,
    "home-cmd": "cd /home/" + SITE.brandTag
  };

  document.querySelectorAll("[data-site]").forEach(function (el) {
    const key = el.getAttribute("data-site");
    if (Object.prototype.hasOwnProperty.call(textMap, key)) {
      el.textContent = textMap[key];
    }
  });

  if (document.body) {
    const mode = document.body.getAttribute("data-title-mode");
    const prefix = document.body.getAttribute("data-title-prefix");
    if (mode === "home") {
      document.title = SITE.brandFull + " — Systems & Engineering Sandbox";
    } else if (mode === "404") {
      document.title = "404 — Route Not Found | " + SITE.brandFull;
    } else if (prefix) {
      document.title = prefix + " — " + SITE.brandFull;
    }
  }
})();
