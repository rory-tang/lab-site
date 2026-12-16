/**
 * Site configuration
 *
 * Leave domain/brand fields as "auto" to derive them dynamically from window.location.hostname.
 * Example: hosting at "dev.example.com" automatically renders:
 *   brand:       example::dev
 *   eyebrow:     SANDBOX // DEV.EXAMPLE.COM
 *   terminal:    zsh — example@dev:~  /  guest@dev:~$
 *   footerOwner: example.com
 *
 * Gradient theme presets (`theme`):
 *   "cyber"   - Cyan -> Emerald with violet glow (default)
 *   "aurora"  - Violet -> Sky blue with pink glow
 *   "sunset"  - Amber orange -> Coral rose with orchid glow
 *   "ocean"   - Sky -> Electric blue with teal glow
 *   "matrix"  - Neon green -> Mint teal with lime glow
 *   "crimson" - Neon rose -> Amber gold with fuchsia glow
 */
window.SITE_CONFIG = {
  // Gradient color theme preset
  theme: "cyber",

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
