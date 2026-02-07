# Phase 2A: Combined implementation plan (TRA-24 + TRA-26)

**Tickets:** [TRA-24](https://linear.app/trail-brew/issue/TRA-24) (Finalise site IA) · [TRA-26](https://linear.app/trail-brew/issue/TRA-26) (Update navigation)  
**Project:** Personal Website Phase 2 · **Branch suggestion:** `tmutambwe/tra-24-tra-26-phase-2a-ia-and-nav`

---

## 1. Summary of scope

| Ticket   | Goal |
|----------|------|
| **TRA-24** | Lock top-level structure: **Work**, **Build**, **Trail**, and optional **Now** sections. |
| **TRA-26** | Add navigation links for these sections while keeping the hero experience clean and uncluttered. |

**Current state:** Single home page with Hero, header (logo + theme + dropdown with About #about, Contact /contact). No Work/Build/Trail/Now yet.

---

## 2. Implementation order

Do **TRA-24 first** (define IA and sections), then **TRA-26** (wire nav to those sections). Both can be delivered in one branch.

---

## 3. TRA-24 – Finalise site IA

### 3.1 Define the IA

- **Work** – e.g. portfolio, case studies, or “what I do”.
- **Build** – e.g. side projects, tools, or “what I build”.
- **Trail** – e.g. writing, blog, or “trail of thinking”.
- **Now** (optional) – e.g. “what I’m doing now” / now page.

Decide for each:

- **URL:** section on home (e.g. `/#work`, `/#build`, `/#trail`, `/#now`) vs dedicated routes (e.g. `/work`, `/build`, `/trail`, `/now`).
- **Content:** placeholder sections vs minimal real content for Phase 2A.

Recommendation for Phase 2A: **single-page with section IDs** (`#work`, `#build`, `#trail`, `#now`) so nav is “add links” only and hero stays one scroll. Dedicated routes can come later.

### 3.2 Implement the structure

1. **Add section IDs on the home page**
   - In `home-page-with-loader.tsx` (or equivalent), add distinct sections below the hero, each with a stable id:
     - `id="work"`
     - `id="build"`
     - `id="trail"`
     - `id="now"` (if including Now).
   - Use minimal placeholder content per section (e.g. heading + short line) so the IA is real and linkable.

2. **Optional: shared config**
   - Add a small constants/config (e.g. `lib/site-ia.ts` or `config/sections.ts`) that exports:
     - Section ids and labels (e.g. `Work`, `Build`, `Trail`, `Now`).
   - Use this for both IA (which sections exist) and for nav (TRA-26), so the structure is “locked” in one place.

3. **Document the IA**
   - In this repo (e.g. in `docs/` or README), add a short “Site IA” note: top-level sections are Work, Build, Trail, (optional) Now, and how they’re exposed (e.g. “Home page sections with # anchors”).

---

## 4. TRA-26 – Update navigation

### 4.1 Keep hero clean

- No extra hero content; nav changes are in the **header only** (existing `site-header.tsx`).
- Hero stays as-is: avatar, headline, subtext, primary CTA.

### 4.2 Add nav links for new sections

1. **Use the IA config (if added)**
   - Nav items = sections from `lib/site-ia.ts` (or similar): Work, Build, Trail, (Now).
   - Links = `/#work`, `/#build`, `/#trail`, `/#now`.

2. **Update `site-header.tsx`**
   - **Desktop:** Add visible nav links (e.g. Work, Build, Trail, Now) next to the logo or in a horizontal bar, without crowding. Keep Theme + menu for secondary items.
   - **Mobile:** Keep the existing dropdown; add menu items for Work, Build, Trail, Now (and keep About, Contact if they remain).
   - Ensure:
     - Links use the same section ids (`#work`, etc.) so in-page scroll works.
     - Accessible labels and, if needed, `aria-current` for active section (can be added later).

3. **Optional polish**
   - Smooth scroll for `#` links (e.g. `scroll-behavior: smooth` or a small scroll-into-view helper).
   - If “Now” is optional, consider a feature flag or config so it can be hidden from nav until content exists.

---

## 5. File-level checklist

| Step | File / area | Action |
|------|-------------|--------|
| 1 | `lib/site-ia.ts` (or `config/sections.ts`) | Add section definitions (id, label, optional). |
| 2 | `components/home-page-with-loader.tsx` | Add sections with `id="work"`, `id="build"`, `id="trail"`, `id="now"` and placeholder content. |
| 3 | `components/site-header.tsx` | Add nav links from config; desktop + dropdown; keep hero untouched. |
| 4 | `app/globals.css` or layout | Optional: `scroll-behavior: smooth` for anchor links. |
| 5 | `docs/` or README | Short “Site IA” note (TRA-24). |

---

## 6. Acceptance criteria (combined)

- [ ] **TRA-24:** Top-level structure is fixed: Work, Build, Trail, (optional) Now; each is a defined section (with id) on the home page.
- [ ] **TRA-24:** IA is documented in repo (e.g. docs or README).
- [ ] **TRA-26:** Header includes links to Work, Build, Trail, (Now); clicking scrolls to the right section.
- [ ] **TRA-26:** Hero is unchanged and uncluttered; no new content inside the hero block.
- [ ] **TRA-26:** Mobile nav (dropdown) includes the new section links plus existing About/Contact as desired.

---

## 7. Out of scope for this plan

- Full content for Work, Build, Trail, Now (placeholders are enough for Phase 2A).
- Dedicated routes (`/work`, `/build`, etc.) unless you explicitly choose that instead of `#` sections.
- “About” and “Contact” placement can stay as-is; only ensure they don’t conflict with the new section links.

---

## 8. Quick start

1. Create branch: `tmutambwe/tra-24-tra-26-phase-2a-ia-and-nav` (or use TRA-26 branch and mention TRA-24 in the same PR).
2. Implement TRA-24 (sections + optional config + docs).
3. Implement TRA-26 (header nav from config, hero unchanged).
4. Test: click each nav item and confirm scroll to correct section; check mobile dropdown.
5. Mark TRA-24 and TRA-26 complete in Linear and open PR.

---

## 9. Code review (post-implementation)

**Reviewed:** Phase 2A implementation (TRA-24, TRA-26) + mobile nav overlay.

### What’s in good shape

- **`lib/site-ia.ts`** – Single source of truth for sections; typed (`SiteSection`); `getNavSections(includeOptional)` and `getSectionHref(id)` keep nav and sections in sync.
- **`components/home-page-with-loader.tsx`** – Uses `SITE_SECTIONS` for section order; each section has correct `id` and `scroll-mt-24` for sticky header; placeholder content is minimal and consistent.
- **`components/site-header.tsx`** – Desktop nav uses IA config with hover states (`hover:text-muted-foreground`, `hover:underline`). Mobile: full-screen overlay rendered via `createPortal(..., document.body)` with `z-[100]` so it always sits above particles and main content; solid background `bg-white dark:bg-zinc-950`; nav links at bottom-left, lowercase, with hover; `mounted` guard avoids hydration issues with the portal.
- **`app/globals.css`** – `scroll-behavior: smooth` on `html` for in-page anchors.

### Optional follow-ups

- **Body scroll lock:** When the mobile overlay is open, consider `overflow: hidden` on `body` to prevent background scroll (e.g. in `useEffect` when `mobileMenuOpen` is true).
- **Focus trap:** For accessibility, optionally trap focus inside the overlay and restore focus to the menu button on close.
- **IA doc:** Add a one-line “Site IA” note to README or docs (sections: Work, Build, Trail, Now; home page `#` anchors) to fully satisfy TRA-24 documentation.
