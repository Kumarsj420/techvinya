# Marketing site redesign for the beta: plan

Status: **approved by the owner (2026-12-25: "go with your recommendations")**: light direction, apply with a cap, other industries public as "opens later", security firms hidden from menus, the 14-day schedule · Written 2026-12-25 · Launch 1 January 2027
Branch: `feat/beta-redesign` (on `feat/brand-tech-vinya`) · Decisions: platform blueprint, 2026-12-25

## 1. The brief

**What the site must do:** turn visitors into **beta applications** from businesses we can actually
serve, and say honestly what exists on 1 January and what comes later.

**Who reads it:** owners and managers of businesses anywhere in the world. They aren't technical.
In the first weeks most come from LinkedIn posts and personal outreach. Travel businesses can use
the beta fully; everyone else can apply and is told when their industry opens.

**What is true on 1 January (V1):** Vinya AI Studio builds a travel business's website from a
description; Vinya Dashboard runs its enquiries, quotes, bookings, invoices, campaigns and reviews.
Education is next. Versions follow monthly (V2 mid-Feb, V3 mid-Mar, V4 mid-Apr, about six months
to everything planned).

**Brand rules that shape the design** (`docs/brand-guidelines.md` in the platform repo): Tech Vinya
is for any business, so general copy never names one industry except as an example. Travel gets
its own page, and "travel opens first" appears as roadmap fact, never as "travel only". Category
"AI business operating system"; pillars Build · Run · Care · Grow; no prices.

## 2. What's wrong today

Content (these are bugs, whatever the design):

- The hero says "For travel, health, education, e-commerce, security and more, from 1 January
  2027". On 1 January only travel works.
- The FAQ says the platform is "being built for several industries at once … security firms".
  Security isn't in the industry plan any more (education, real estate, health, ecommerce).
- The beta form asks for interests by the old pillar names (Operate, Connect) and lists
  "Cybersecurity firm".
- The offer says "a big discount". The public offer is: **first month free, no card, then a
  discount for six months**.
- No roadmap, no Sign in link, and the privacy policy doesn't mention the beta data rule.

Design: it uses most of the looks that make a page read as generated: near-black with one acid
accent, an italic serif word in every headline, tracked all-caps labels above every section, a
monospace label face, an arrow on every button, the same rounded card everywhere, and a fade-up on
every section. Several sections are a heading and an empty glow until they scroll in.

## 3. Direction: "watch it get built"

The one thing only Tech Vinya can show: **a sentence becomes a working business**. The hero is
that moment, using real output from the product, not illustrations. Everything else stays quiet
so that moment carries the page.

### Colour

The brand fixes ink and cyan. The change is how they're used: **light page, ink type, cyan as a
signal** (the live thing, the selected thing, the one button), with ink bands where the product
itself is shown, as the app does in dark mode.

| Name     | Hex       | Use                                                         |
| -------- | --------- | ----------------------------------------------------------- |
| Paper    | `#F6F8FA` | Page background (cool, not cream)                           |
| Ink      | `#03060C` | Type, product bands, footer                                 |
| Slate    | `#4A5568` | Secondary text (7.1:1 on Paper)                             |
| Mist     | `#ACB7C7` | Brand grey: rules, quiet text on ink                        |
| Cyan     | `#01FFF6` | Signal on ink: live states, focus, the primary button       |
| Deep sea | `#00788A` | Cyan's partner on Paper for links and text (4.9:1 on Paper) |

Pure cyan is never used as text on a light background (1.2:1); on Ink it reaches 16:1. On light, the button is
ink with a cyan edge or glow.

### Type

- **Bricolage Grotesque** (already self-hosted) for headlines, set large and tight, using its
  width range: condensed for the biggest lines. It's the personality.
- **Geist** for everything else, the same family the product uses, so screenshots and page feel
  related.
- Removed: Instrument Serif and the accent word, Geist Mono labels (mono stays only for real code
  on the API page), all-caps eyebrows.
- Scale (rem): 0.875 · 1 · 1.25 · 1.563 · 2.441 · 3.815 · 5.96. Body line length under 70
  characters.

### Layout and motion

- Left-aligned throughout; centred only for the final call to action.
- Product screenshots are the imagery: real captures of the trip page, the Studio and the
  Dashboard Today page, desktop and phone, taken from the running app with sample data.
- **One orchestrated moment:** the hero sequence. No fade-ups elsewhere; hover states only where
  something is clickable. Reduced motion shows the finished state at once.
- Cards only where content is a set of like things (features of an app); everything else is plain
  text on the page.

## 4. Pages

| Page                   | Route                         | Change                                                                                                  |
| ---------------------- | ----------------------------- | ------------------------------------------------------------------------------------------------------- |
| Home                   | `/`                           | Redesigned (§5)                                                                                         |
| Apply for early access | `/beta` (kept)                | Reworked form and offer (§6)                                                                            |
| Roadmap                | `/roadmap` (new)              | Versions by month, what each brings, "planned" not promised                                             |
| Travel                 | `/services/travel` (kept URL) | The first full industry page: what the Studio builds, what the Dashboard runs, real screens             |
| Other industries       | `/services/{slug}`            | Each says "opens later" with its roadmap version and an Apply button; Security firms removed from menus |
| How it works           | `/work`                       | Kept, copy checked                                                                                      |
| About, Contact         |                               | Copy checked only                                                                                       |
| Privacy, Terms         |                               | Beta data rule (§7), data export, early-access terms                                                    |
| Header                 |                               | Product, Industries, Roadmap, Docs · **Sign in** · **Apply**                                            |

`/services/cybersecurity` stays reachable (search engines know it) but leaves the menus and says
it isn't planned for now. Removing it means a redirect: owner's choice.

## 5. Home page

```
┌──────────────────────────────────────────────────────────────┐
│ Tech Vinya   Product  Industries  Roadmap  Docs  Sign in [Apply]
├──────────────────────────────────────────────────────────────┤
│ PAPER                                                        │
│  Describe your business.                                     │
│  Vinya AI builds it, runs it and grows it.   ┌─────────────┐ │
│                                              │ "We run     │ │
│  The AI business operating system: your      │  small-group│ │
│  website, enquiries, bookings and growth     │  treks in   │ │
│  in one place.                               │  Himachal…" │ │
│                                              │   ▼ builds  │ │
│  [Apply for early access]  Opens 1 Jan 2027  │ trip page   │ │
│  First month free · no card                  │ + enquiry   │ │
│                                              │   in inbox  │ │
│                                              └─────────────┘ │
├──────────────────────────────────────────────────────────────┤
│ INK BAND: Two apps                                           │
│  Vinya AI Studio — build       Vinya Dashboard — run & grow  │
│  [real Studio screenshot]      [real Today screenshot]       │
│  4 short lines each                                          │
├──────────────────────────────────────────────────────────────┤
│ PAPER: Build · Run · Care · Grow                             │
│  four plain columns, one sentence and one real detail each   │
├──────────────────────────────────────────────────────────────┤
│ PAPER: Industry by industry                                  │
│  Travel ........ open from 1 Jan 2027   [See travel]         │
│  Education ..... next                                        │
│  Real estate, health, ecommerce ... later  [Roadmap]         │
├──────────────────────────────────────────────────────────────┤
│ PAPER: What early access gives you (offer, 4 lines)          │
│ FAQ (accordion, corrected answers)                           │
├──────────────────────────────────────────────────────────────┤
│ INK: Apply for early access [Apply]   (centred)              │
│ Footer                                                       │
└──────────────────────────────────────────────────────────────┘
```

**The hero moment:** a brief types itself in a chat box (a real travel brief), then the box
becomes the real trip page built from it, then a small "New enquiry" card arrives beside it from
the Dashboard. About 6 seconds, once, then still; a Replay button. Under reduced motion, or
before scripts load, the finished frame shows. The example is travel because that's what's real,
and the brief line rotates through other kinds of business only after their industries open.

**The industry list is a timeline**, not cards: a real sequence, so a line with dates is honest
structure.

## 6. Apply for early access (`/beta`)

- **Access model:** apply, with a cap. Applications reach the team by email (as today) and are
  answered by a person; travel businesses are invited first, others are told when their industry
  opens. Beta users then sign up in the app, where publishing already needs a staff-approved free
  month.
- Fields: name, email, business name, **industry** (Travel; Education; Real estate; Health;
  Ecommerce; Another kind), website (optional), country, **what you'd use first** (Build a
  website, Run enquiries and bookings, Grow with campaigns and reviews, Not sure yet), anything
  else, consent.
- The offer, exactly: first month free with no card; a discount for six months after; direct help
  from the team; your feature requests heard.
- After sending: "Thanks, we've got your application. We reply within two working days." (The
  team must be able to keep that promise.)

## 7. The beta data rule (Privacy and Terms)

During the beta (1 Jan – 30 Jun 2027): a business on the free month that hasn't made a payment may
have its account and data deleted after one month. Businesses that have paid keep their data. A
business can export its data before then. We'd add: reminder emails before deletion. The exact
schedule is the owner's to confirm.

## 8. Order of work (about three days)

1. Tokens, fonts, header and footer on the new look; content fixes from §2 (day 1).
2. Home page with real screenshots; the hero sequence (day 1–2).
3. Apply page and form; Roadmap page (day 2).
4. Travel page; other industry pages marked "later"; Privacy and Terms (day 3).
5. Check: phone and desktop, keyboard, reduced motion, Lighthouse, links, then owner review.

Screenshots come from the platform's dev app with sample data, so no customer data appears.

## 9. For the owner to decide

1. Approve the direction: light page with ink product bands, the hero sequence, the type changes.
   Or keep the current dark look and only fix content and the generic details.
2. Apply with a cap and a reply within two working days: yes?
3. Industry pages for health, ecommerce, education: keep them public, marked "later"?
4. Security firms: hide from menus (page stays), or remove with a redirect?
5. The deletion schedule to state publicly (proposed: free month ends, 14 days to pay or export,
   reminders at 7 days and 1 day, then deletion).

## 10. Built (2026-12-25)

All of §4 on `feat/beta-redesign`: new tokens and type (`globals.css`, ink bands via `.band-ink`),
header with Sign in and Apply, footer on ink, home page with the hero sequence (Replay button;
reduced motion and no-script show the finished frame), Apply page and form (industry, country,
website, what you'd use first), Roadmap (`src/lib/roadmap.ts`: dates are the owner's, contents a
draft for the owner to confirm), Industries list and pages by status (travel with real screens;
others "planned"; security hidden from menus, sitemap and search), How it works, About, Contact,
Terms (`#beta`: offer and the 14-day data rule) and Privacy, 404, and the share image.

Screens are real captures from the platform's test servers with saved AI replies (a temporary
capture journey, not committed): Studio, trip page (desktop crop and phone), Today and Leads with
three enquiries sent from the trip page, the composer. The business email is on a reserved
`.example` domain. Old effects (fx, mockups, Reveal, icons, serif and mono fonts) are removed.

Checked: typecheck, lint, production build; every page on desktop and phone; keyboard order and
visible focus on the home page; reduced motion. Not done: Lighthouse, a VoiceOver pass, a lawyer's
review of the terms, and a real send of the form (needs the Resend key on the server).

## 11. Round 2 (owner, 2026-12-25)

Owner asked for a more modern look: bento layouts, liquid glass where it fits, a sticky header with
no bottom border at the top, an interactive nav with dropdowns, Apply as a white button with a
gradient border, and a user icon instead of the "Sign in" text.

- **Glass utilities** in `globals.css`: `glass` (cards over light), `glass-strong` (header and menus,
  where text must be read), `glass-ink` and `glass-dark` (over ink), each with a solid fallback for
  `prefers-reduced-transparency` and browsers without backdrop blur. Soft colour fields behind them
  come from `mesh` / `mesh-ink`. Write `-webkit-backdrop-filter` **before** `backdrop-filter`:
  Lightning CSS keeps only the last of the pair, so the other order drops the blur in Chrome.
- **Header:** fixed, transparent with no border at the top; past 8 px it becomes a glass pill. The
  glass is a separate layer behind the bar, because a blur on the bar would stop the menus inside it
  from blurring the page. Product and Industries open menus (Phosphor icons, statuses) on hover or
  click; Escape closes and returns focus, and so do clicks outside and leaving by keyboard. A
  click right after hover-open keeps the menu open. Sign in is a user icon with the label "Sign in".
  Phone: one glass panel with groups and the Apply button; the page behind is locked.
- **Apply buttons** use `look="apply"` (`apply-ring`): white with a cyan-sky-violet gradient border.
- **Bento:** `BentoTile` in `ui.tsx`. Home "Two apps" is a bento on ink (Studio and Dashboard tiles
  with screens, chat example, enquiry list, three facts); Build/Run/Care/Grow and the offer are glass
  tiles over the mesh. Hero brief and enquiry cards are glass.
- Phosphor icons added (`@phosphor-icons/react` 2.1.10, MIT, same pinned version as the platform).

Checked: typecheck, lint, production build; every page on desktop and phone without errors; menus by
mouse, click and keyboard; the header at the top and scrolled; the phone menu closes on navigation.

**Round 2b (owner, 2026-12-25):** Apply's border is a full spectrum (green, yellow, orange, pink,
violet, blue, teal) at 2.5 px on white. Light sections are plain white: the colour fields are gone,
the page is `#ffffff`, and light bento tiles are soft grey cards (`bg-paper`, hairline border)
instead of glass. The header is full width, not floating: content centred at the page width
(`container-x`), plain white with no line at the top, frosted (`bar-glass`, 93% white) with a
hairline below once the page scrolls. The colour fields stay inside the dark band.
