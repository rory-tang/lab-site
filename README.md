# Terminal Lab

A lightweight, zero-dependency static engineering sandbox site with a dark geek theme, an interactive web terminal, project pages, field notes, and client-side developer utilities.

- **Live Demo**: [https://lab.soldierrmb.top](https://lab.soldierrmb.top)

## Features

- **Pure Static**: Plain HTML, CSS, and vanilla JavaScript — no build step, no bundler, no external CDN dependencies.
- **Interactive Terminal**: Built-in command prompt supporting `help`, `ls`, `projects`, `notes`, `tools`, `open <target>`, `whoami`, `stack`, `neofetch`, `date`, and `clear`.
- **Configurable Domain & Branding**: Automatically adapts brand name, subdomain tag (not limited to `lab`), terminal prompt, eyebrow badge, 404 page, and footer copyright from `window.location.hostname`, or via a single config file (`site.config.js`).
- **Browser Dev Utilities**: Client-side Unix timestamp converter, JSON formatter/minifier, and Base64/URL codec (`/tools.html`).

## Configuration

Edit [`site.config.js`](./site.config.js) to customize domain and branding when deploying to another server or subdomain:

```js
window.SITE_CONFIG = {
  // Set to "auto" to derive from window.location.hostname, or specify e.g. "dev.example.com"
  domain: "auto",
  fallbackDomain: "lab.example.com",

  // Rendered as `<brandName>::<brandTag>` (set to "auto" to derive from domain)
  brandName: "auto",
  brandTag: "auto",

  eyebrowPrefix: "SANDBOX",
  operator: "auto",
  footerOwner: "auto",
  footerNote: "Personal Engineering Lab"
};
```

In `"auto"` mode, deploying to `dev.example.com` automatically renders `example::dev`, `SANDBOX // DEV.EXAMPLE.COM`, and `guest@dev:~$` without modifying any HTML files.

## Structure

```text
.
├── index.html           # Landing page + interactive web terminal
├── style.css            # Shared dark theme stylesheet
├── site.config.js       # User-editable site & domain configuration
├── site.js              # Runtime hydration for domain/brand slots
├── tools.html           # Client-side utilities (timestamp, JSON, Base64/URL)
├── 404.html             # Custom 404 page
├── favicon.svg
├── robots.txt
├── projects/            # Project detail pages
│   ├── raft-kv-lite.html
│   ├── nettrace-xdp.html
│   └── cronmesh.html
└── notes/               # Technical field notes
    ├── index.html
    ├── postgres-indexes.html
    ├── systemd-timers.html
    ├── go-http-timeouts.html
    └── linux-io-triage.html
```

## Local Preview

```bash
python -m http.server 8000
```

## Deploy to a Static Web Root

Sync the repository directory to your web server root (for example `/var/www/site/`) while keeping Git metadata out of the public directory:

```bash
sudo rsync -av --delete \
  --exclude='.git' \
  --exclude='.gitignore' \
  --exclude='README.md' \
  ./ /var/www/site/
```

Adjust file ownership to match your web server user if needed (e.g. `caddy`, `www-data`, or `nginx`).
