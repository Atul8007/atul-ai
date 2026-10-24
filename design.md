# Atul Mundakkal — Portfolio Design System

> **Design Reference Document**
> Covers visual identity, architecture, design tokens, component catalog, layout systems, animation vocabulary, iconography, responsive strategy, and page composition.

---

## Table of Contents

- [1. Design Philosophy](#1-design-philosophy)
- [2. Visual Identity](#2-visual-identity)
- [3. Architecture & Information Hierarchy](#3-architecture--information-hierarchy)
- [4. Design Tokens](#4-design-tokens)
- [5. Typography System](#5-typography-system)
- [6. Iconography — Pixel Art System](#6-iconography--pixel-art-system)
- [7. Component Catalog](#7-component-catalog)
- [8. Layout Systems](#8-layout-systems)
- [9. Animation & Motion Vocabulary](#9-animation--motion-vocabulary)
- [10. Responsive Strategy](#10-responsive-strategy)
- [11. Page Composition](#11-page-composition)
- [12. SEO & Meta Strategy](#12-seo--meta-strategy)
- [13. Deployment & Hosting](#13-deployment--hosting)

---

## 1. Design Philosophy

The portfolio is designed as a **developer documentation site** — not a traditional creative portfolio. It takes direct visual and structural inspiration from **Shopify.dev Docs** and the **Superset.sh** showcase pattern, creating a presentation format that feels native to the Shopify ecosystem Atul works in.

### Core Principles

| Principle | Implementation |
|---|---|
| **Documentation-First** | Content is structured like API docs — sections, callouts, code blocks, and breadcrumbs replace typical portfolio cards and hero images |
| **Static First** | Zero frameworks. Pure HTML5 + CSS3 + Vanilla JS. No build step, no bundler, no React |
| **Developer Authenticity** | Interactive terminal, IDE window mockups, and CLI-style content presentation signal engineering depth |
| **Platform Native** | The design language mirrors Shopify.dev so closely that the portfolio feels like a natural extension of the Shopify developer ecosystem |
| **Pixel Art Retro Layer** | All icons are hand-crafted 16×16 SVG pixel art rendered with `shape-rendering: crispEdges` — a distinctive visual signature |

---

## 2. Visual Identity

### Brand Mark

The brand logo is a **pixelated Shopify bag** — an 8-bit SVG interpretation of the Shopify shopping bag icon, rendered at 20×20px in Shopify Pixel Green (`#95bf47`). It appears in the header and footer.

### Brand Text

```
ATUL MUNDAKKAL
```

- Font: `Geist` (sans-serif)
- Weight: 700
- Size: 0.95rem
- Letter-spacing: -0.01em
- Accompanied by a monospace badge: `portfolio` in `JetBrains Mono`

### Brand Badge

A small pill tag next to the brand text:

- Background: `rgba(149, 191, 71, 0.12)`
- Border: `rgba(149, 191, 71, 0.3)`
- Text: `#95bf47` (dark mode) / `#3d6b0a` (light mode)
- Font: `JetBrains Mono`, 0.72rem, uppercase, 700

---

## 3. Architecture & Information Hierarchy

### Site Structure

```
index.html              → Single-page dashboard (5 sections: Overview, Projects, About, Experience, Contact)
├── about.html           → Standalone doc page (3-column layout with sidebar + TOC)
├── projects.html        → Standalone doc page (sidebar + project detail cards)
├── experience.html      → Standalone doc page (timeline view)
├── contact.html         → Standalone doc page (contact methods + form)
├── capabilities.html    → Tech stack & capabilities doc
├── tech-stack.html      → Detailed tech proficiency breakdown
├── what-i-work-on.html  → Service/specialization overview
├── lab.html             → Experimental projects & prototypes
├── htmlviewer.html      → Full-screen interactive terminal portfolio demo
├── case-studies/
│   ├── unlimited-variants.html
│   ├── multi-dropdown-filtering.html
│   ├── option-values.html
│   └── custom-return-reasons.html
└── projects/
    ├── figclaw.html
    ├── profile-switcher.html
    ├── theme-inspector.html
    ├── wacspace.html
    └── wishify.html
```

### Content Hierarchy Pattern

Each page follows a consistent doc-style hierarchy:

1. **Doc Tag** — Monospace uppercase label (e.g., `WHAT I'VE SHIPPED`)
2. **Doc Title** — Primary heading, 2rem+, bold
3. **Doc Lead** — Subtitle paragraph, muted color, 1.1rem
4. **Callout Blocks** — Bordered panels for key information
5. **Card Grids** — Responsive grids for project showcases
6. **Code Blocks** — Syntax-highlighted developer content
7. **Flow Diagrams** — Architectural data flow visualizations

---

## 4. Design Tokens

### Dark Theme (Default — `data-theme="dark"`)

| Token | Value | Usage |
|---|---|---|
| `--bg-main` | `#0b0f19` | Primary background |
| `--bg-header` | `#0b0f19` | Fixed header background |
| `--bg-surface` | `#111827` | Card / panel surfaces |
| `--bg-surface-alt` | `#161e2e` | Alternate surfaces |
| `--bg-surface-hover` | `#1f2937` | Hover state surfaces |
| `--bg-sidebar` | `#0e131f` | Sidebar background |
| `--border-color` | `#1f2937` | Primary borders |
| `--border-subtle` | `#161e2e` | Subtle/internal borders |
| `--text-primary` | `#f9fafb` | Primary text |
| `--text-secondary` | `#9ca3af` | Secondary/body text |
| `--text-muted` | `#6b7280` | Muted labels |
| `--accent-shopify` | `#95bf47` | Primary accent (Shopify green) |
| `--accent-cyan` | `#38bdf8` | Secondary accent (links, highlights) |
| `--accent-purple` | `#c084fc` | Tertiary accent |
| `--accent-indigo` | `#818cf8` | Quaternary accent |
| `--accent-warning` | `#f59e0b` | Warning/amber accent |
| `--accent-alert` | `#ef4444` | Destructive/error accent |
| `--code-bg` | `#030712` | Code block background |
| `--code-header-bg` | `#111827` | Code block header |
| `--code-text` | `#e5e7eb` | Code text |

### Light Theme (`data-theme="light"`)

| Token | Value | Usage |
|---|---|---|
| `--bg-main` | `#ffffff` | Primary background |
| `--bg-surface` | `#f1f5f9` | Card surfaces |
| `--bg-surface-alt` | `#e8edf3` | Alternate surfaces |
| `--text-primary` | `#0f172a` | Primary text |
| `--text-secondary` | `#334155` | Secondary text |
| `--accent-shopify` | `#3d6b0a` | Darkened green for contrast |
| `--accent-cyan` | `#0369a1` | Darkened cyan for contrast |
| `--accent-purple` | `#7e22ce` | Darkened purple for contrast |
| `--border-color` | `#cbd5e1` | Borders |

### Spacing & Layout Tokens

| Token | Value |
|---|---|
| `--header-height` | `56px` |
| `--sidebar-width` | `240px` |
| `--toc-width` | `220px` |
| `--max-content-width` | `1280px` |
| `--radius-sm` | `4px` |
| `--radius-md` | `8px` |
| `--radius-lg` | `14px` |
| `--transition` | `all 0.18s cubic-bezier(0.16, 1, 0.3, 1)` |

---

## 5. Typography System

### Font Stack

| Role | Font | Fallbacks |
|---|---|---|
| **Sans-serif (body)** | `Geist` | -apple-system, BlinkMacSystemFont, San Francisco, system-ui, sans-serif |
| **Monospace (code)** | `JetBrains Mono` | Fira Code, monospace |
| **Typewriter (hero)** | `Space Mono` | JetBrains Mono, Fira Code, Courier New, monospace |

### Type Scale

| Element | Size | Weight | Line-height | Letter-spacing |
|---|---|---|---|---|
| Hero Title (h1) | 2.35rem | 700 | 1.2 | -0.02em |
| Doc Title (h2) | 2.2rem | 800 | 1.15 | -0.03em |
| Section Heading (h2) | 1.4rem | 700 | — | -0.02em |
| Sub-heading (h3) | 1.05rem | 600 | — | — |
| Body text | 0.94rem | 400 | 1.65 | — |
| Doc Lead | 1.1rem | 400 | 1.5 | — |
| Card title | 1.5rem | 700 | — | -0.02em |
| Card body | 0.92rem | 400 | 1.55 | — |
| Doc Tag | 0.72rem | 700 | — | 0.06em (uppercase) |
| Callout title | 0.75rem | 700 | — | 0.05em (uppercase) |
| Code | 0.85rem | 400 | 1.5 | — |
| Nav links | 0.88rem | 500 | — | — |
| Sidebar links | 0.86rem | 400 | — | — |
| Badge/pill | 0.72rem | 700 | — | 0.04em |

### Base Font Size

```css
html { font-size: 15px; }
```

### Anti-aliasing

```css
body {
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
}
```

---

## 6. Iconography — Pixel Art System

All icons throughout the portfolio are **custom 8-bit pixel art SVGs** rendered at 16×16px. This is a defining visual signature.

### Rendering Rules

```css
.px-icon {
    width: 16px;
    height: 16px;
    shape-rendering: crispEdges;
    image-rendering: pixelated;
}
```

### Icon Inventory

| Icon | Color | Usage |
|---|---|---|
| Shopify bag (pixelated) | `#95bf47` | Brand logo, hero, footer |
| Search magnifier | `currentColor` | Search trigger button |
| Sun/Moon (pixelated) | `#f59e0b` | Theme toggle |
| GitHub mark (pixelated) | `currentColor` | GitHub profile link |
| Sidebar toggle | `currentColor` | Mobile sidebar |
| Shield/checkmark | `#10b981` | Callout titles |
| Toolbox | `#10b981` | Experience callouts |

### Dot Status Indicators

Small colored circles used in the IDE tree and terminal:

| Class | Color | Meaning |
|---|---|---|
| `.dot-red` | `#ef4444` | Close/error |
| `.dot-yellow` | `#f59e0b` | Warning/pending |
| `.dot-green` | `#95bf47` | Active/success |
| `.dot-orange` | `#95bf47` (aliased) | In-progress |
| `.dot-pink` | `#c084fc` | Special/creative |

---

## 7. Component Catalog

### 7.1 Header (`doc-header`)

A fixed top bar (56px height) mimicking Shopify.dev:

- **Left**: Sidebar toggle (mobile) → Brand logo + text + badge + status pill
- **Center**: Top navigation links with active underline indicator (2px Shopify green)
- **Right**: "Ask Assistant" pill button → Search trigger → Theme toggle → GitHub icon link

### 7.2 Hero Banner (`shopify-hero-banner`)

Full-width split hero section:

- **Left pane**: Typewriter-animated title (`Space Mono`), subtitle, two CTA buttons
- **Right pane**: Interactive mini terminal with command input
- **Background**: Ambient radial gradient glow (`pulseAmbient` animation, 8s loop)
- Layout: `grid-template-columns: 1.1fr 1fr`

### 7.3 Mini Terminal (`mini-terminal-window`)

A macOS-style terminal embedded in the hero:

- **Header**: Traffic light dots (red, yellow, green) + title text
- **Body**: Welcome message + clickable command shortcut buttons
- **Input line**: Prompt (`atul@system ~ %`) + text input
- Supports commands: `help`, `projects`, `shopify`, `tools`, `skills`, `about`, `contact`, `sudo hire atul`, `clear`

### 7.4 IDE Showcase (`superset-ide-window`)

A full macOS IDE mockup (inspired by Superset.sh):

**Structure — 3-pane layout:**

| Pane | Content |
|---|---|
| **Left nav** | Vertical tab list: Projects, CustomReturns, FigClaw, ProfileSwitcher, ShopifyThemeCheck |
| **IDE header** | Traffic light dots → tabs (claude, codex, gemini, deepseek, +) → Run/PR actions → File/Changes/Review tabs → diff summary |
| **Left tree pane** | File tree with sections: AI LAB (7 items) + THEMES (3 items), each with colored dots and diff counts |
| **Center pane** | Dynamic tab content — switches based on left nav selection. Shows CLI output, tables, toast notifications |
| **Right files pane** | File spec groups showing modified files with diff counts |

**Tab content types:**
- **Projects**: Shopify CLI `app dev` output with prerequisite checkmarks
- **CustomReturns**: Customer Account Extension build output
- **FigClaw**: Automation table with component/pipeline/status columns
- **ProfileSwitcher**: CLI auth list showing multiple store environments
- **ShopifyThemeCheck**: Theme dev server output with theme check results

### 7.5 Case Study Cards (`shopify-card`)

Tall cards in a responsive grid with:

- Monospace case study label (color-coded)
- Title (h2, 1.5rem, 700)
- Description paragraph
- Pill CTA button
- Bottom illustration: Custom inline SVG pixel art diagrams

**Card variants by color:**

| Card | Accent Color | Border |
|---|---|---|
| Unlimited Variants | `#95bf47` (Shopify green) | Shopify green |
| Multi-Dropdown Search | `#38bdf8` (cyan) | Cyan |
| Option Values | `#a855f7` (purple) | Purple |
| Custom Return Reasons | `#10b981` (emerald) | Emerald |

### 7.6 Callout Block (`doc-callout`)

Information panels with left accent border:

```
┌──────────────────────────────────
│ [3px colored left border]
│ CALLOUT TITLE (monospace, uppercase, accented)
│ Body text (0.9rem, muted)
└──────────────────────────────────
```

Used for: engineering principles, experience timeline, contact methods, philosophy sections.

### 7.7 Code Block (`code-block`)

Developer code presentation:

- **Header**: Filename + language tag + copy button
- **Body**: Pre-formatted code with syntax highlighting

Syntax colors: `.hl-kw` (pink `#f472b6`), `.hl-fn` (cyan `#38bdf8`), `.hl-str` (green `#95bf47`), `.hl-cmt` (gray `#6b7280`)

### 7.8 Toast Notification (`claude-toast-card`)

Floating notification cards inside the IDE:

- Avatar + label (colored, 0.68rem)
- Timestamp/status
- Message text
- Footer: diff summary + action button
- `floatToast` animation: subtle 5px vertical float, 5s loop

### 7.9 Command Palette (`search-modal`)

Spotlight-style search overlay (⌘K):

- Backdrop: `rgba(0,0,0,0.6)` + 4px blur
- Palette: 580px max-width, surface background
- Input with search icon
- Results list with title, subtitle, tag

### 7.10 Assistant Drawer

Side drawer chat panel (Shopify.dev assistant replica):

- 440px width, slides in from right
- Dark theme: `#071018` background, `#162a3c` borders
- Header with cyan accent (`#38bdf8`)
- Chat bubbles: User (shopify-green bg) vs Assistant (surface-alt bg)
- 4-dot pulsing grid loading indicator
- Floating pill input bar at bottom (999px border-radius)
- Suggestion pills

### 7.11 Contact Card

Inline CTA banner:

- Flex layout: text left, button right
- Surface background with border
- Title + subtitle + primary CTA button
- Stacks vertically on mobile

### 7.12 Flow Diagram (`flow-diagram`)

Architectural data flow visualization:

- Vertical stack of step blocks connected by arrow indicators
- Surface background, bordered, rounded
- Monospace text in each step

### 7.13 Footer (`doc-footer`)

Minimal documentation footer:

- Border-top separator
- Brand logo + text (left)
- Navigation links (right)
- Wraps on mobile

---

## 8. Layout Systems

### 8.1 Documentation 3-Column Layout

Used on standalone pages (about, projects, experience, etc.):

```css
.doc-layout {
    grid-template-columns: 240px minmax(0, 1fr) 220px;
    /* Sidebar | Main Content | Table of Contents */
}
```

Variants:
- `.no-toc` → 2 columns (no right TOC)
- `.full-width` → 1 column (used on index.html)

### 8.2 Card Grids

```css
.shopify-cards-grid {
    grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
}
```

Converts to horizontal scroll on `≤ 1200px` with snap scrolling and custom Shopify-green scrollbar.

### 8.3 IDE 3-Pane Split

```css
.superset-ide-body {
    grid-template-columns: 200px 1fr 220px;
    /* Tree | Content | Files */
}
```

Collapses to single-column on tablet/mobile (left/right panes hidden).

---

## 9. Animation & Motion Vocabulary

### Entrance Animations

| Animation | Duration | Easing | Effect |
|---|---|---|---|
| `premiumSurfaceIn` | 0.85s | `cubic-bezier(0.16, 1, 0.3, 1)` | Fade + blur + translate from below + slight overshoot |
| `detailIn` | 0.65s (0.2s delay) | Same | Fade + blur + translate for child elements |
| `codeLineIn` | 0.55s | Same | Fade + horizontal translate + blur for code lines |
| `tabSlideFadeIn` | 0.35s | Same | Fade + translate + blur for IDE tab content switching |

### Ambient Animations

| Animation | Duration | Effect |
|---|---|---|
| `pulseAmbient` | 8s (alternate) | Radial gradient glow behind hero, scale + translate |
| `floatToast` | 5s (infinite) | Toast card floats up 5px and back |
| `blinkCursor` | 0.75s (steps) | Terminal cursor blink |
| `cyanPulse` | 1.2s (infinite) | 4-dot loading indicator for assistant |

### Interaction Animations

| Trigger | Effect |
|---|---|
| Card hover | `translateY(-3px)` + enhanced shadow |
| Button hover sheen | Linear gradient sweep from left to right (`sheenPass`, 1.1s) |
| Button active | `translateY(1px) scale(0.98)` |
| Nav item hover | `translateX(4px)` |
| Nav item active | `translateX(6px)` + inset shadow glow |
| Cursor spotlight | Radial gradient follows `--pointer-x` / `--pointer-y` CSS variables |
| Glass reflection | Linear gradient sheen sweeps across on hover |

### Reduced Motion

Full `prefers-reduced-motion: reduce` compliance — all animations disabled, transitions simplified to `opacity 0.2s`.

---

## 10. Responsive Strategy

### Breakpoints

| Breakpoint | Target | Key Changes |
|---|---|---|
| `≤ 1200px` | Small desktop | Card grid → horizontal scroll slider |
| `≤ 1024px` | Tablet | Hero → single column; TOC hidden; IDE → single column (side panes hidden) |
| `≤ 820px` | Small tablet | Sidebar → fixed off-canvas drawer; Top nav hidden; Sidebar toggle visible |
| `≤ 768px` | Mobile | Full mobile layout: stacked hero, full-width buttons, constrained max-widths (480px), brand badge hidden, assistant btn hidden |
| `≤ 480px` | Small mobile | Further constrained (410px max-width), reduced font sizes, scrollable nav tabs |
| `≤ 380px` | Compact phones | 330px max-width, minimal brand text (0.78rem), "Ask" button truncated |

### Mobile-Specific Design Decisions

- Hero CTA buttons stack vertically at full width
- IDE side panes (tree + files) are hidden; only center content pane shown
- Left nav converts to horizontal scrollable pill tabs
- Terminal window gets full width
- Card grid becomes single column
- Contact card stacks vertically
- Footer stacks vertically
- Status pill indicator appears in header on mobile (replacing hidden elements)
- Custom scrollbar styling on horizontal scroll areas

---

## 11. Page Composition

### Index (Single-Page Dashboard)

```
┌──────────────────────────────────────┐
│ Fixed Header (56px)                  │
├──────────────────────────────────────┤
│ Section 1: Hero Banner               │
│   [Typewriter Title] [Mini Terminal]  │
├──────────────────────────────────────┤
│ Section 2: Projects                   │
│   [IDE Showcase — 3-pane mockup]      │
│   [4-Column Case Study Card Grid]     │
├──────────────────────────────────────┤
│ Section 3: About                      │
│   [Philosophy Callout]                │
│   [3-Column Engineering Principles]   │
├──────────────────────────────────────┤
│ Section 4: Experience                 │
│   [Specialization Callout]            │
│   [Timeline Callout Stack]            │
├──────────────────────────────────────┤
│ Section 5: Contact                    │
│   [CTA Banner Card]                   │
│   [3-Column Contact Method Cards]     │
├──────────────────────────────────────┤
│ Footer                               │
└──────────────────────────────────────┘
```

- ScrollSpy updates top nav active state via `IntersectionObserver`
- Smooth scroll with `scroll-padding-top` offset for header

### Standalone Doc Pages (about, projects, experience, etc.)

```
┌──────────────────────────────────────┐
│ Fixed Header                         │
├────────┬──────────────────┬──────────┤
│ Sidebar│  Main Content    │   TOC    │
│ (240px)│  (flexible)      │ (220px)  │
│        │                  │          │
│ Nav    │  Breadcrumb      │ On This  │
│ Groups │  Doc Tag         │ Page     │
│        │  Title           │          │
│        │  Lead            │ Section  │
│        │  Content...      │ Links    │
└────────┴──────────────────┴──────────┘
```

### Case Study Pages

Full documentation treatment with:
- Breadcrumb navigation
- Heading anchor groups (with hover-reveal `#` icons)
- Section lead descriptions
- Bulleted spec lists (custom `▪` bullets in Shopify green)
- Pixel art SVG diagrams
- Code blocks with syntax highlighting
- Gated link cards for next steps

---

## 12. SEO & Meta Strategy

### Meta Tags (per page)

- `<title>` — Descriptive, format: `Page — Atul Mundakkal Portfolio`
- `<meta name="description">` — Unique per page
- `<link rel="canonical">` — Absolute URL to `atul-ai.pages.dev`
- Open Graph tags: `og:type`, `og:url`, `og:title`, `og:description`, `og:image`

### Technical SEO

- Semantic HTML5 structure (`header`, `nav`, `main`, `section`, `footer`)
- Single `<h1>` per page
- Proper heading hierarchy (`h1` → `h2` → `h3`)
- Accessible `aria-label` attributes on interactive elements
- `rel="noopener"` on external links
- Unique `id` attributes on all sections and interactive elements

---

## 13. Deployment & Hosting

| Property | Value |
|---|---|
| **Host** | Cloudflare Pages |
| **Repository** | `github.com/Atul8007/atul-ai` (branch: `main`) |
| **Build command** | None (pure static) |
| **Build output** | Root (`/`) |
| **Live URL** | `https://atul-ai.pages.dev` |
| **Framework** | None — vanilla HTML/CSS/JS |
| **Bundle size** | ~190KB total (HTML + CSS + JS, uncompressed) |
| **Assets** | `og-preview.png` (679KB), `profile.png` (698KB) |

### Performance Optimizations

- No framework runtime
- CSS loaded with cache-bust query string (`?v=5.4.0`)
- Font preconnect for Google Fonts
- `scroll-behavior: smooth` (native CSS)
- Minimal JS — event delegation, IntersectionObserver, no dependencies
- Edge-served via Cloudflare CDN

---

## Appendix: File Manifest

| File | Size | Purpose |
|---|---|---|
| `index.html` | 56.7KB | Main single-page dashboard |
| `style.css` | 69.6KB | Complete design system (3086 lines) |
| `script.js` | 51.4KB | Interactive features (1056 lines) |
| `about.html` | 12.6KB | About page |
| `projects.html` | 21.7KB | Projects listing |
| `experience.html` | 12.9KB | Experience timeline |
| `contact.html` | 12.8KB | Contact page |
| `capabilities.html` | 5.9KB | Capabilities overview |
| `tech-stack.html` | 12.2KB | Tech stack detail |
| `what-i-work-on.html` | 12.2KB | Services overview |
| `lab.html` | 9.6KB | Lab / experiments |
| `htmlviewer.html` | 20.2KB | Full terminal demo |
| `case-studies/*.html` | ~38-51KB each | 4 deep-dive case studies |
| `projects/*.html` | ~6-19KB each | 5 project documentation pages |
