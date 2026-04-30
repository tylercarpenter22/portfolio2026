# Portfolio Site — Build Specification

> Living spec for Tyler's portfolio. Updated as decisions are made. Reference this before building any new page.

---

## 1. Overview

### Goal
A personal portfolio site for **Tyler Carpenter**, positioned as a **Cyber and Software Engineer**. Primary audience: recruiters and hiring managers for Cyber, SWE, and Cyber Engineering roles, plus general professional presence.

### Core positioning
- **Active Secret Security Clearance** — lead differentiator, visible in hero and experience page.
- Range across full-stack and security — let projects prove depth.
- Has an incoming job (Northrop Grumman). Site is for professional presence, not active job hunting.

### Design direction
**"90% calm, 10% loud."** Clean, modern foundation with selective bold moments. Neutral gray foundation (dark mode) / white (light mode), with navy as the primary brand accent throughout both modes.

**Light mode is the default.** Dark mode is supported and toggled by the user.

**Color logic:**
- **Navy (`#1e3a8a`) is used consistently in both modes** — for buttons, eyebrow labels, accents, and structural elements.
- **Buttons**: Navy across the board. Primary = solid navy. Secondary = `bg-primary/80` in light mode, `#4b61a1` (the computed blend) in dark mode. Ghost = muted text.
- **Dark mode background** is a neutral dark grey (`#1e2028`) — intentionally grey rather than blue so navy reads distinctly.
- Theme switching uses `disableTransitionOnChange` to prevent color flash.

---

## 2. Tech Stack

| Layer | Choice |
|---|---|
| Framework | **Next.js 16 (App Router)** |
| Language | **TypeScript** (strict mode) |
| Styling | **Tailwind CSS v4** |
| Animation | **Framer Motion** (installed, not yet used) |
| Content | **MDX** for project case studies (`@next/mdx` + `@mdx-js/loader` + `@mdx-js/react`) |
| Icons | **Lucide React** + **simple-icons** (tech logos) + devicons CDN (Java) |
| Fonts | **Geist Sans** (body) + **Geist Mono** (accents/code) via `next/font/google` |
| Utilities | `clsx` + `tailwind-merge` via `cn()` helper |
| Hosting | **GitHub Pages** (static export — `output: "export"`) |
| Domain | TBD |

### Static export constraints
- No server actions, no API routes, no server-only features.
- `images.unoptimized: true` required.
- `.nojekyll` file in `/public` to prevent Jekyll processing.

---

## 3. Sitemap

```
/                          Home — hero, skills, featured projects
/projects                  Full projects grid with filter chips
/projects/[slug]           Individual project case study (MDX)
/experience                Work history + Education + Certifications + Clearance
/about                     Bio, interests, involvement
/contact                   Email + social links (NO form)
```

### Navigation
Top nav (left → right): **Projects · Experience · About · Contact** + theme toggle + GitHub icon.

---

## 4. Design System

### Color tokens (as implemented in `globals.css`)

```css
/* LIGHT MODE (default) */
--background: #ffffff;
--foreground: #1a1f2e;
--muted: #f5f5f3;
--muted-foreground: #5a5f6b;
--border: #e5e5e2;
--primary: #1e3a8a;          /* Deep navy */
--primary-foreground: #ffffff;
--accent: #d97706;           /* Amber — reserved for MDX links, not UI chrome */
--accent-foreground: #ffffff;
--ring: #d97706;

/* DARK MODE */
--background: #1e2028;       /* Neutral dark grey — not blue, so navy reads clearly */
--foreground: #dce4f0;
--muted: #25272f;
--muted-foreground: #8a8f9e;
--border: #2e3040;
--primary: #1e3a8a;          /* Same deep navy as light mode */
--primary-foreground: #ffffff;
--accent: #1e3a8a;
--accent-foreground: #ffffff;
--ring: #1e3a8a;
```

### Button variants (in `components/ui/button.tsx`)
| Variant | Light mode | Dark mode | Used for |
|---|---|---|---|
| `primary` | `bg-primary` (solid navy) | `bg-primary` (solid navy) | Main CTA (View Projects) |
| `secondary` | `bg-primary/80` (80% opacity navy) | `bg-[#4b61a1]` (same computed blend) | Secondary CTAs |
| `outline` | `border border-border text-foreground` | same | Neutral actions |
| `ghost` | `text-muted-foreground hover:text-foreground` | same | Tertiary (Resume ↗) |

> `#4b61a1` = `#1e3a8a` at 80% blended over white — hardcoded so dark background doesn't bleed through and alter the perceived colour.

### Typography
- `Geist Sans` — all body and headings
- `Geist Mono` — eyebrows, badges, code, stat values
- Hero: `text-5xl md:text-7xl lg:text-8xl font-semibold tracking-tight`
- H1: `text-4xl md:text-5xl font-semibold tracking-tight`
- H2: `text-2xl md:text-3xl font-semibold`
- Eyebrow: `font-mono text-sm tracking-widest uppercase text-primary`

### Spacing rhythm
- Horizontal padding: `px-6 md:px-12 lg:px-24` (via `Container`)
- Max content width: `max-w-6xl mx-auto`
- Section vertical: `py-24 md:py-32`

---

## 5. File Structure (current state)

```
portfolio-site-2026/
├── app/
│   ├── layout.tsx                  # Root layout, fonts, ThemeProvider, Nav, Footer
│   ├── page.tsx                    # Home (Hero → SkillsStrip → FeaturedProjects)
│   ├── globals.css                 # Tailwind v4 + CSS variable design tokens
│   ├── providers.tsx               # ThemeProvider (disableTransitionOnChange)
│   ├── experience/
│   │   └── page.tsx                # Clearance banner + Work + Education + Certs
│   ├── projects/
│   │   ├── page.tsx                # Projects grid + filter chips
│   │   └── [slug]/
│   │       └── page.tsx            # MDX case study renderer
│   ├── about/
│   │   └── page.tsx                # Bio + interests + involvement
│   └── contact/
│       └── page.tsx                # Email + socials only
├── components/
│   ├── ui/
│   │   ├── button.tsx              # Button + buttonVariants()
│   │   ├── card.tsx
│   │   ├── badge.tsx
│   │   ├── theme-toggle.tsx
│   │   └── icons.tsx               # GithubIcon, LinkedinIcon (inline SVG)
│   ├── layout/
│   │   ├── nav.tsx
│   │   ├── footer.tsx
│   │   └── container.tsx
│   ├── sections/
│   │   ├── hero.tsx                # Two-column hero with portrait
│   │   ├── skills-strip.tsx        # Icon + name chips with bullet separators
│   │   └── featured-projects.tsx   # 3-card grid from lib/projects.ts
│   └── projects/
│       ├── project-card.tsx        # Card with optional cover image
│       └── projects-grid.tsx       # Client component — filter chips + grid
├── content/
│   └── projects/
│       ├── bloomboard.mdx
│       ├── crm-system.mdx
│       └── dnd-character-sheet.mdx
├── lib/
│   ├── utils.ts                    # cn()
│   ├── constants.ts                # SITE_CONFIG, NAV_LINKS
│   └── projects.ts                 # PROJECTS data, getAllProjects(), getFeaturedProjects(), getProjectBySlug()
├── types/
│   └── project.ts                  # ProjectFrontmatter, Project interfaces
├── mdx-components.tsx              # Global MDX component overrides (required for @next/mdx)
└── public/
    ├── .nojekyll
    ├── portrait.png
    └── Resume_Carpenter_Tyler_2026-3.pdf
```

---

## 6. Page Specs

### 6.1 Home (`/`) — COMPLETE

Sections top to bottom:
1. **Nav** — sticky, backdrop-blur on scroll
2. **Hero** — eyebrow, name, bio with clearance callout, 4 buttons, portrait (right column on desktop)
3. **Skills & Technologies** (`01 / TOOLKIT`) — icon+name chips per category, bullet separators
4. **Featured Projects** (`02 / FEATURED WORK`) — 3 cards from `getFeaturedProjects()`
5. **Footer** — copyright, GitHub/LinkedIn, Resume link

### 6.2 Experience (`/experience`) — COMPLETE

1. **Clearance banner** — shield icon, navy border/bg, "Active Secret Security Clearance"
2. **Work Experience** (`01 / Experience`) — vertical timeline, reverse-chronological:
   - Northrop Grumman — Software Engineer (June 2026 – Present) · "Current" pill
   - Northrop Grumman — Technical Intern (June 2025 – May 2026)
   - UCF — Undergraduate Teaching Assistant, Computer Architecture (Jan–May 2025)
3. **Education** (`02 / Education`) — UCF BS IT, Secure Computing & Networks Minor, May 2026
4. **Certifications** (`03 / Certifications`) — 2-col grid: Security+, TestOut Cyber Defense Pro, TestOut IT Fundamentals Pro, AWS Cloud Security Foundations
5. **Resume CTA** — "Download Resume ↗" primary button

### 6.3 Projects (`/projects`) — COMPLETE

- Filter chips: All / Full-stack / Security / Other (client component, empty state per filter)
- Card grid: 3 col desktop / 2 tablet / 1 mobile
- Cards support optional `cover` image (16:9, hover scale); placeholder shows project number when no cover set
- Data from `lib/projects.ts`

### 6.4 Project detail (`/projects/[slug]`) — COMPLETE

- `dynamicParams = false` + `generateStaticParams` from `getAllProjects()`
- Back link, status badge, title, tagline
- Metadata strip: role · timeframe · stack badges
- GitHub / demo links (hidden when empty)
- MDX body via dynamic import `@/content/projects/${slug}.mdx`

### 6.5 About (`/about`) — COMPLETE

- Two-column layout: bio + involvement (left), interests + links (right sidebar)
- Bio: 3 paragraphs — who Tyler is, security + full-stack angle, outside interests
- Involvement: Hack@UCF, INIT (update with accurate details)
- Interests list, GitHub + LinkedIn links

### 6.6 Contact (`/contact`) — COMPLETE

- Short intro paragraph
- Email — large mono `mailto:` link
- GitHub + LinkedIn social row
- No form

---

## 7. Content Models

### Project data (in `lib/projects.ts`)
Project metadata lives as typed TypeScript objects — no YAML frontmatter. MDX files in `content/projects/` contain body content only.

```ts
{
  title: string
  slug: string
  tagline: string
  summary: string
  role: string
  timeframe: string
  status: "Live" | "In development" | "Completed" | "Archived"
  featured: boolean
  order: number
  tags: string[]          // used for filter chips: "fullstack" | "security" | "other"
  stack: string[]
  links: { demo?: string; github?: string }
  cover?: string          // path to image in /public, e.g. "/images/projects/foo.png"
}
```

### Project case study MDX structure
1. One-line pitch (H2)
2. The problem
3. My role
4. Key technical decisions
5. What I'd do differently

---

## 8. Build Order

### ✅ Phase 1 — Scaffold
### ✅ Phase 2 — Home page
### ✅ Phase 3 — Experience page
### ✅ Phase 4 — MDX system + projects
### ✅ Phase 5 — Projects index
### ✅ Phase 6 — About + Contact pages

### 🔲 Phase 7 — Polish
- 404 page
- OG images
- Favicon
- Accessibility pass
- Lighthouse audit (target 95+)

### 🔲 Phase 8 — Launch
- GitHub Pages deploy
- Domain (if purchased)
- Google Search Console

---

## 9. Non-Negotiables

- **Performance:** Lighthouse ≥ 95. No heavy client-side libraries without reason.
- **Accessibility:** Keyboard nav, semantic HTML, proper heading hierarchy, alt text, AA contrast.
- **Mobile first:** Design at 375px first.
- **No broken links:** WIP projects link to README if no live demo.
- **Restraint:** If unsure whether to add an animation or effect, don't.
- **Static export:** No server-only features. Everything must build with `output: "export"`.

---

*Reference this file throughout the build. Update it when decisions change.*
