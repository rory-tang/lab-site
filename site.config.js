/**
 * Site configuration
 *
 * Leave fields as "auto" to derive them dynamically from window.location.hostname.
 * Example: hosting at "dev.example.com" automatically renders:
 *   brand:       example::dev
 *   eyebrow:     SANDBOX // DEV.EXAMPLE.COM
 *   terminal:    zsh — example@dev:~  /  guest@dev:~$
 *   footerOwner: example.com
 *
 * Override any field explicitly when deploying behind an IP, custom label, or non-standard domain.
 */
window.SITE_CONFIG = {
  // Full domain name, e.g. "dev.example.com", or "auto"
  domain: "auto",

  // Fallback domain when previewing on localhost, IP address, or file://
  fallbackDomain: "lab.example.com",

  // Brand rendered as `<brandName>::<brandTag>`, or "auto"
  brandName: "auto",
  brandTag: "auto",

  // Badge prefix above hero headline
  eyebrowPrefix: "SANDBOX",

  // Handle shown in terminal title & whoami, or "auto"
  operator: "auto",

  // Footer copyright owner ("auto" derives root domain)
  footerOwner: "auto",
  footerNote: "Personal Engineering Lab"
};
