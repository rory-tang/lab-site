(function () {
  const THEME_PRESETS = {
    cyber: { bg: "#070a10", label: "Cyan -> Emerald (violet glow)" },
    aurora: { bg: "#090714", label: "Violet -> Sky (pink glow)" },
    sunset: { bg: "#0d080d", label: "Orange -> Rose (orchid glow)" },
    ocean: { bg: "#060b14", label: "Sky -> Blue (teal glow)" },
    matrix: { bg: "#050c08", label: "Green -> Mint (lime glow)" },
    crimson: { bg: "#0d070a", label: "Rose -> Amber (fuchsia glow)" }
  };

  const STORAGE_KEY = "site_theme_override";

  const cfg = Object.assign(
    {
      theme: "cyber",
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

  function normalizeTheme(name) {
    const key = String(name || "").trim().toLowerCase();
    return Object.prototype.hasOwnProperty.call(THEME_PRESETS, key) ? key : "cyber";
  }

  const configuredTheme = normalizeTheme(cfg.theme);

  function getInitialTheme() {
    try {
      const raw = window.localStorage && window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.from === configuredTheme && THEME_PRESETS[parsed.value]) {
          return parsed.value;
        }
      }
    } catch (_) {
      // Ignore storage errors in restricted contexts
    }
    return configuredTheme;
  }

  function applyTheme(name, persist) {
    const chosen = normalizeTheme(name);
    if (chosen === "cyber") {
      document.documentElement.removeAttribute("data-theme");
    } else {
      document.documentElement.setAttribute("data-theme", chosen);
    }

    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta && THEME_PRESETS[chosen]) {
      meta.setAttribute("content", THEME_PRESETS[chosen].bg);
    }

    if (persist) {
      try {
        if (chosen === configuredTheme) {
          window.localStorage.removeItem(STORAGE_KEY);
        } else {
          window.localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify({ from: configuredTheme, value: chosen })
          );
        }
      } catch (_) {
        // Ignore storage errors
      }
    }

    if (window.SITE) {
      window.SITE.theme = chosen;
    }
    return chosen;
  }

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
  const activeTheme = applyTheme(getInitialTheme(), false);

  const SITE = {
    theme: activeTheme,
    defaultTheme: configuredTheme,
    themes: THEME_PRESETS,
    setTheme: function (name) {
      if (String(name || "").trim().toLowerCase() === "reset") {
        return applyTheme(configuredTheme, true);
      }
      const key = String(name || "").trim().toLowerCase();
      if (!Object.prototype.hasOwnProperty.call(THEME_PRESETS, key)) {
        return null;
      }
      return applyTheme(key, true);
    },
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
