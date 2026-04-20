# Handoff: Lumen SaaS Web App

## Overview

Lumen is a software licensing platform with three purchase models:
1. **Pay-as-you-go** — metered per-minute billing from account credits
2. **Monthly plan** — flat $29/month with a 3.5h/day per-seat cap
3. **Offline month** — one-time $59 key, fully offline for 30 days (reorder $39)

The design covers four pages: Landing, User Console, Offline Key Lookup, and Documentation.

---

## About the Design Files

The files in this bundle are **high-fidelity HTML prototypes** — design references showing intended look, layout, copy, and behavior. They are **not production code to copy directly**.

Your task is to **recreate these designs in your codebase's existing environment** (React, Next.js, Vue, etc.) using its established component library, routing, and state management. If no environment exists yet, Next.js 14 (App Router) + Tailwind CSS is a natural fit given the component structure.

Open `app.html` in a browser to interact with the full prototype.

---

## Fidelity

**High-fidelity.** Colors, typography, spacing, interactions, copy, and data are all defined. Recreate pixel-closely, adapting only where your framework's conventions differ (e.g. replace inline `onClick` with proper router `<Link>` tags).

---

## Design Tokens

### Colors

```
--bg:          #fafaf7   (page background)
--bg-2:        #ffffff   (card/surface)
--bg-3:        #f3f2ed   (subtle fill, tags, code)
--ink:         #0f1012   (primary text)
--ink-2:       #3a3c40   (secondary text)
--ink-3:       #6e7075   (muted / labels)
--ink-4:       #9a9ca0   (very muted)
--line:        #e6e5df   (border, divider)
--line-2:      #d9d8d1   (stronger border)
--accent:      #4f46e5   (indigo — default; user-switchable)
--accent-soft: #eef0ff   (accent tint for backgrounds)
--ok:          #10b981   (success green)
--warn:        #fbbf24   (warning amber)
--danger:      #e5484d   (destructive red)
```

Dark mode equivalents — apply via `data-theme="dark"` on `<html>`:

```
--bg:    #0b0c0e
--bg-2:  #111215
--bg-3:  #16181c
--ink:   #f5f5f3
--ink-2: #c7c9cd
--ink-3: #8b8e94
--line:  #222429
```

### Accent palette (user-selectable — 12 options)

| id       | hex      |
|----------|----------|
| indigo   | #4f46e5  |
| violet   | #7c3aed  |
| fuchsia  | #c026d3  |
| rose     | #e11d48  |
| orange   | #ea580c  |
| amber    | #d97706  |
| lime     | #65a30d  |
| emerald  | #059669  |
| teal     | #0d9488  |
| cyan     | #0891b2  |
| slate    | #475569  |
| ink      | #0f1012  |

### Typography

```
Display / serif:  Instrument Serif — italic, weight 400
                  Use for large headings, hero titles, stat values
Body / UI:        Geist — weights 300/400/500/600/700
                  Use for all body text, labels, buttons
Monospace:        JetBrains Mono — weights 400/500
                  Use for license keys, code, kickers, metrics
```

Four font-pairing presets (user-switchable):
- `geist` — Geist + Instrument Serif (default)
- `grotesk` — Space Grotesk throughout
- `serif` — Fraunces throughout
- `mono` — IBM Plex Mono body + Instrument Serif display

### Spacing & shape

```
--radius:    6px   (inputs, small cards)
--radius-lg: 14px  (large cards, pricing)
shadow-1:    0 1px 2px rgba(15,16,18,.04), 0 2px 6px rgba(15,16,18,.04)
shadow-2:    0 10px 30px rgba(15,16,18,.07), 0 2px 6px rgba(15,16,18,.04)
```

---

## Page 1 — Landing (`src/landing.jsx`)

### Purpose
Marketing page explaining the three licensing methods and driving conversion to a trial or purchase.

### Layout
Max-width 1320px centered, 28px horizontal padding. Sections:
1. **Hero** (3 variants — switchable via Tweaks)
2. **Pricing grid** — 3 cards
3. **Feature strip** — 3 columns
4. **Footer** — 4-column grid

### Hero — "Editorial" variant (default)
- 2-column grid: `1.1fr 0.9fr`, gap 56px, align-items end
- **Left column:**
  - Eyebrow: tag chip + kicker mono label
  - H1: display serif italic, `clamp(44px, 6.2vw, 96px)`, line-height 0.98, letter-spacing -0.02em. Contains `<em>` in accent color.
  - Subtitle: 18px, `var(--ink-2)`, max-width 46ch
  - CTA row: primary button + ghost button
  - Meta strip: 3 items, 13px muted text
- **Right column:** "hero-visual" card — aspect-ratio 4/5, diagonal rule pattern overlay, contains a `<Plaque>` (license key display) + a session meter widget

### Hero — "Big type" variant
- Giant display type `clamp(72px, 14vw, 220px)`, line-height 0.9
- Below: 4-column grid with 2-col text block + pricing callout + CTA

### Hero — "Terminal" variant
- 2-column grid; left = copy, right = dark terminal block (`bg: #0b0c0e`) with colored spans for syntax highlighting (green `#86efac`, purple `#c4b5fd`, amber `#fbbf24`, gray `#6e7075`)

### Pricing cards
3 cards in a `repeat(3, 1fr)` grid, gap 20px.

| # | Name | Price | Featured |
|---|------|-------|---------|
| 01 | Pay-as-you-go | $3/h | No |
| 02 | Monthly plan | $29/mo | Yes (dark bg `var(--ink)`) |
| 03 | Offline month | $59 one-time | No |

Featured card: `background: var(--ink); color: var(--bg)`. Badge positioned `top: -10px; right: 20px`.

Each card contains: number label, serif italic name, subtitle, large price, per-unit label, feature list with check icons, full-width CTA button.

### Signature visual: `<Plaque>`
Recurring across pages. A license key display block:
- White card, 1px border, border-radius 10px, padding 14px 16px
- 4px left border in `var(--accent)`
- Two rows: label (muted mono 10px) + status tag on top; large mono key + copy button on bottom
- Expires label at bottom in muted 10px

---

## Page 2 — User Console (`src/console.jsx`)

### Layout
2-column grid: `248px sidebar | 1fr main`. Sidebar is `position: sticky; top: 58px; height: calc(100vh - 58px)`.

### Sidebar
- Org block at top: 32px avatar, org name (500 weight, 14px), plan label (mono 11px muted)
- Section labels: mono 10px, 0.15em tracking, uppercase, very muted
- Nav links: 14px, 9px 10px padding, 8px radius, icon + label. Active: `background: var(--ink); color: var(--bg)`
- Badge counts on right side of link
- Bottom: sign-out link pinned with `margin-top: auto`

### 5 sidebar sections:

#### Dashboard (`section === "dashboard"`)
Three layout variants (user-switchable):

**Bento (default):** 6-column CSS grid, gap 16px
- `b-span-3 b-row-2`: Workspace usage today — total hours across all sub-users, 30-day bar chart, "3 live now" tag
- `b-span-3`: Plan card — plan name + renewal date, note that keys live in Sub-users, Manage plan button
- `b-span-3`: Account credit — balance, auto top-up info, Add credit CTA
- `b-span-2` × 3: Sub-users count (5/5), Month total hours, Next invoice
- `b-span-6`: Recent activity table — Member, Event, Duration, When

**Rows:** Each stat in a full-width card as a `grid-template-columns: 2fr 1fr 1fr 1fr` row — label left, sub-text, spacer, action button right.

**Focused:** Giant session time centered (140px italic display), progress bar, 3 mini stat cards below.

#### Sub-users (`section === "subusers"`)
- Search input (with search icon) + segmented control (All / Active / Suspended)
- Table columns: Member (avatar + name + email), Role, License key (mono 12px), Status (tag), Last seen, Actions (⋯ button)
- 5 demo rows with realistic data
- Page header: seat count kicker, Invite member CTA (primary), Export keys button

#### Sub-user usage (`section === "usage"`)
- 3 summary stat cards: Total this month, Avg per member, Daily limit hits
- Table columns: Member (avatar + name + key suffix), Today, This week, This month, Sessions, 30-day trend (mini bar chart)
- Segmented period picker: Day / Week / Month / Year
- Export CSV button

#### Billing (`section === "billing"`)
- 2-column layout: `2fr 1fr`
- Left: Current plan card (name, price, renewal, 3 sub-stats) + Invoices table (Date, Description, Amount, Status, Download)
- Right: Credit card + Payment method card (card number display, update button)

#### User settings (`section === "settings"`)
- 2-column grid: `1fr 2fr` — section label/description on left, form card on right
- Four sections: Profile (name, email, timezone), Security (password, 2FA toggle, sign-in alerts toggle), Notifications (two toggles), Danger zone (transfer/delete buttons in danger color)
- Toggle switch: 36×20px pill, moves 16px knob left→right

---

## Page 3 — Offline Lookup (`src/offline.jsx`)

### Purpose
Unauthenticated page where users look up an offline license key or order ID, see their order history, and reorder.

### Layout
Two sections:
1. **Hero/query form** — 2-column grid (`1.1fr 0.9fr`)
2. **Results** — shown below after form submit, full-width

### Query form
- Label + mono input (`placeholder: LMN-OFF-XXXX-XXXX`) + primary search button in a flex row
- Inline error on bad input
- Helper text with clickable demo key
- On submit, validates length ≥ 6 chars

### Result panel (after lookup)
Left column (2fr): active license card with `<Plaque>`, 3 meta stats (Order ID, Activated on, Days remaining), action buttons (Reorder $39, Download manifest, Email receipt)

Right column (1fr): Reorder upsell card — `background: var(--accent-soft)`, "Save $20" tag, serif italic headline, description, full-width CTA

### Order history table
Below result, full-width. Columns: Order ID, License key + machine, Purchased, Expires, Status, Amount, Action (Reorder $39 / Buy new $59 based on status).

Demo data: 4 orders — 1 active (ORD-22A1), 3 expired.

---

## Page 4 — Documentation (`src/docs.jsx`)

### Layout
3-column grid: `220px TOC | 1fr body | 220px aside`. Max-width 1320px.

TOC and aside are `position: sticky; top: 76px`.

### TOC
Section links that highlight on scroll (IntersectionObserver via `getBoundingClientRect`). Active link: `font-weight: 500; color: var(--ink)`.

### Body sections

1. **Welcome** — H1 display serif 56px, large intro paragraph 17px, callout card with CTA
2. **Install** — code block with `brew`, `winget`, `curl` commands
3. **Activate** — bullet list of 3 key formats (LMN-PAY, LMN-A…E, LMN-OFF), CLI example
4. **Sub-users** — numbered 3-step list
5. **Offline mode** — prose + link to Offline lookup page
6. **FAQs** — accordion. Click to expand/collapse, toggle `+` / `−` icon. 6 questions.

### Aside
- Version card: "4.2.1", release date, Download button
- "Edit on GitHub" link

---

## Shared Components

### `<Topbar>`
Sticky, `backdrop-filter: blur(10px)` frosted glass. Brand mark (24px square rounded, dark bg, italic "L"), nav links (pill active state), right-side: Activate button + Sign in + Get Lumen (primary).

### `<Plaque>`
See Landing section above. Props: `label`, `value`, `status` ("Active" → green tag, "Expired" → amber tag), `expires`.

### `<BarChart>`
30-column bar chart, 180px tall. Today's bar solid accent, others in `accent-soft`. Hover darkens bar.

### Buttons (`.btn`)
- Default: white bg, 1px border, 40px height, 18px horizontal padding, 999px radius
- `.primary`: dark bg → hover turns accent
- `.accent`: accent bg
- `.ghost`: transparent, hover fills bg-3
- `.sm`: 32px height, 12px padding, 13px font
- `.lg`: 48px height, 22px padding, 15px font

### Tags (`.tag`)
Inline pill: mono 11px, 0.06em tracking, uppercase. Variants: default (muted), `.solid` (dark), `.accent` (accent tint), `.ok` (green), `.warn` (amber).

---

## Interactions & Behavior

- **Routing:** Single-page, state-driven. `route` ∈ `{landing, console, offline, docs}`. Persist to `localStorage`. `window.scrollTo({top:0})` on route change.
- **Sidebar section:** `section` ∈ `{dashboard, subusers, usage, billing, settings}`. Persist to `localStorage`.
- **Theme/accent/font:** Applied as `data-theme`, `data-accent`, `data-font` attributes on `<html>`.
- **Copy button on Plaque:** `navigator.clipboard.writeText(value)`, button text changes to "Copied" for 1200ms.
- **Toggle switches:** Click toggles boolean state, CSS class `.on` drives the knob position.
- **FAQ accordion:** One open at a time. Click same item to close.
- **Offline query form:** Client-side validation (non-empty, length ≥ 6). On success renders result panel below.
- **Segmented controls / tab filters:** UI-only in prototype; wire to real data in production.

---

## Tweaks (Design System Variants)

These are design exploration controls — implement whichever variant you choose:

| Tweak | Options |
|-------|---------|
| Theme | light / dark |
| Accent | 12 colors (see token table) |
| Font pairing | geist / grotesk / serif / mono |
| Landing hero | editorial / big / terminal |
| Dashboard layout | bento / rows / focused |

---

## Files

| File | Contents |
|------|----------|
| `app.html` | Entry point — loads all scripts, inlines CSS |
| `styles.css` | All CSS tokens, layout, components |
| `src/icons.jsx` | `<Icon name="...">` — 30+ stroke icons |
| `src/ui.jsx` | `<Brand>`, `<Topbar>`, `<Plaque>`, `<BarChart>` |
| `src/tweaks.jsx` | `<TweaksDock>` floating panel |
| `src/landing.jsx` | Landing page — 3 hero variants, pricing, footer |
| `src/console.jsx` | Console — sidebar + 5 sections |
| `src/offline.jsx` | Offline lookup + order history |
| `src/docs.jsx` | Documentation — guide + FAQ accordion |
| `src/app.jsx` | Root — routing, theme application, edit-mode bridge |

---

## Notes for Claude Code

- The prototype uses React 18 + Babel standalone (no build step). In production, use your existing build pipeline.
- Icons are hand-drawn SVG paths — you can replace with your icon library (Lucide, Heroicons, etc.) matching the same names.
- All monetary figures, seat counts, and usage numbers are placeholder data.
- The "Lumen" brand/name is a placeholder — swap in the real product name.
- No backend calls are made — wire up your API for license lookup, billing, usage data, and auth.
