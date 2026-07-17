# Pulse — Interactive Pricing Page
https://fxzan.github.io/interactive-pricing-page/

### A polished SaaS-style pricing page built with Tailwind CSS and vanilla JavaScript.

**Category:** Vanilla — HTML/CSS/Tailwind + JS  
**Stack:** Tailwind CSS v4 · Vanilla JS

---
---

# Core Features

- Monthly / annual billing toggle with animated knob and savings badge
- Currency switcher — USD, EUR, GBP — all prices update instantly
- Three pricing tiers — Free, Pro, Enterprise — in a responsive card grid
- Dynamic Pro pricing — price and annual savings text update per currency and billing cycle
- Feature comparison table — highlighted rows on hover, checkmarks and crosses
- FAQ accordion — smooth expand/collapse with CSS transitions, multiple items openable independently
- Contact sales modal — Enterprise tier CTA with full form, focus trap, Escape to close, and focus return
- Sticky header that gains a frosted glass border on scroll
- Fully accessible — ARIA attributes throughout, keyboard navigable, focus management on modal

---
---

# Design Reference

## Color tokens

| Token | Hex | Role |
| --- | --- | --- |
| `bg` | `#F7F6F3` | Page canvas |
| `surface` | `#FFFFFF` | Cards, table, modal, FAQ |
| `card` | `#FFFFFF` / `#0E0E0E` | Light cards / featured Pro card |
| `border` | `#E4E2DC` | All borders and dividers |
| `accent` | `#4540DE` | Primary brand — buttons, links, highlights |
| `on-accent` | `#FFFFFF` | Text on accent fills |
| `ink-1` | `#0E0E0E` | Primary text |
| `ink-2` | `#5A5A5A` | Secondary text — descriptions, body copy |
| `ink-3` | `#9A9A9A` | Muted text — captions, labels, placeholders |
| `accent-bg` | `#F0EFFC` | Accent tint — badges, focus rings |

### Color usage rules

- `accent` appears on the hero headline, featured card top bar, badges, and interactive states only
- `ink-1` as a background color is reserved exclusively for the featured Pro card
- Color is never the sole signal — always paired with shape, label, or icon

---

## Typography

### Typefaces

| Role | Family | Weights used | Source |
| --- | --- | --- | --- |
| Display | Sora | 700 | Google Fonts |
| Body | Inter | 400, 500 | Google Fonts |

### Type scale

| Name | Size | Weight | Tracking | Line height | Font |
| --- | --- | --- | --- | --- | --- |
| Hero | `clamp(2.5rem, 5.5vw, 4.125rem)` | 700 | `-.04em` | `1.06` | Display |
| Heading 1 | `clamp(1.5rem, 3vw, 2rem)` | 700 | `-.025em` | `1.2` | Display |
| Heading 2 | `1.375rem` | 700 | `-.02em` | `1.25` | Display |
| Body large | `1rem` | 400 | `0` | `1.65` | Body |
| Body | `0.875rem` | 400 | `0` | `1.6` | Body |
| Body small | `0.8125rem` | 400 | `0` | `1.55` | Body |
| Eyebrow / Overline | `0.6875rem` | 700 | `+.1em` | `1` | Body |
| Caption / Footnote | `0.75rem` | 400 | `0` | `1.5` | Body |

### Typography rules

- Weights in use: 400 · 500 · 700 only
- Uppercase reserved for overline / eyebrow labels and table group headers only
- Negative tracking required on all Display text — loose tracking at large sizes reads cheap
- `-webkit-font-smoothing: antialiased` applied globally

---

## Buttons

### Base

```css
.btn {
  display: inline-block;
  font-family: Body; /* Inter */
  font-size: 0.8125rem;
  font-weight: 500;
  padding: 0.75rem 1.75rem;
  border: 2px solid transparent;
  border-radius: 0.375rem;
  cursor: pointer;
  transition: all 200ms;
}
```

### Variants

| Variant | Class | Default | Hover / Active / Focus |
| --- | --- | --- | --- |
| Default | `.btn` | `bg: surface` · `border: #d4d2cc` | `bg: border` |
| Primary (dark) | `.btn-secondary` | `bg: ink-1` · `text: surface` | `bg: ink-2` · `border: ink-2` |
| Dark card | `.btn` on `bg-ink-1` | `text: surface` · `border: rgba(255,255,255,.22)` | `border: accent-light` · `text: accent-light` |

---

## Spacing & Layout

### Page

| Property | Value |
| --- | --- |
| Max content width | `1060px` |
| Horizontal padding — desktop | `40px` (`px-10`) |
| Header height | `60px` (`h-15`) |
| Main section gap | `80px` (`gap-20`) |

### Component spacing

| Component | Padding |
| --- | --- |
| Card internal | `32px` (`p-8`) |
| Table cell | `16px` (`p-4`) |
| FAQ trigger | `24px 16px` (`px-6 py-4`) |
| Modal | `48px 32px 32px` (`pt-12 pb-8 px-8`) |
| CTA band | `64px 0` (`py-16`) |

### Grid

| Context | Columns | Gap |
| --- | --- | --- |
| Pricing cards — desktop | `repeat(3, 1fr)` | `0` — border via `border-border` on wrapper |
| Pricing cards — mobile | `1fr` | — |

### Breakpoints

| Breakpoint | Changes |
| --- | --- |
| Mobile `≤ 768px` | Cards stack · nav hidden · padding reduces |

---

## Components

### Pricing Card

| Property | Free / Enterprise | Pro (featured) |
| --- | --- | --- |
| Background | `surface` `#FFFFFF` | `ink-1` `#0E0E0E` |
| Top accent bar | none | `4px border-accent` |
| Feature text | `ink-2` | `ink-3` |
| Feature divider | `border` | `ink-2` |
| Checkmark | `accent` | white |

### Billing Toggle

| Property | Value |
| --- | --- |
| Track size | `42 × 22px` (`w-10.5 p-0.5`) |
| Off state | `bg: border` · `border: #d4d2cc` |
| On state | `bg: accent` · `border: accent` |
| Knob | `18 × 18px` · white · soft shadow |
| Knob animation | `translate-x-4.5` CSS transition · `duration-200` |
| ARIA | `role="button"` · `aria-pressed` |

### FAQ Accordion

| Property | Value |
| --- | --- |
| Container | `surface` · `border` · `rounded-2xl` |
| Trigger open color | `accent` |
| Icon | `+` SVG · `rotate-45` when open |
| Icon open state | `border-accent` · `bg-accent/10` |
| Body animation | `max-h-0` → `max-h-56` · `duration-200` |
| Behaviour | Multiple items openable simultaneously — by design |

### Modal

| Property | Value |
| --- | --- |
| Overlay | `bg-black/35` · `backdrop-blur-md` |
| Panel | `surface` · `rounded-2xl` · `max-w-108` |
| Entry | `opacity-0` → `opacity-100` · `duration-200` |
| Inert | `inert` attribute on modal when closed — blocks all interaction |
| Focus trap | Tab / Shift+Tab cycle within modal |
| Escape | Closes modal · returns focus to trigger |
| ARIA | `aria-hidden` toggled on overlay and modal |

---

## Animation

| Element | Duration | Trigger |
| --- | --- | --- |
| Toggle knob | `200ms` | Toggle click |
| Save badge | `200ms` opacity + `translate-y` | Annual billing on |
| Pro savings text | `200ms` opacity + `translate-y` | Annual billing on |
| FAQ body | `200ms` | Accordion click |
| Modal | `200ms` opacity | Open / close |
| Sticky header border | `200ms` | Scroll past `10px` |
| Currency buttons | `300ms` | `aria-pressed` CSS selector |

---

## Accessibility

| Pattern | Implementation |
| --- | --- |
| Focus styles | `:focus-visible` · `2px solid accent` · `outline-offset: 2px` |
| Toggle | `aria-pressed` on button |
| Currency buttons | `aria-pressed` · CSS `[aria-pressed="true"]` for active style |
| FAQ | `aria-expanded` on each trigger |
| Modal | `aria-hidden` on overlay and panel · `inert` when closed · focus trap · returns focus on close |
| Live regions | `aria-hidden` toggled on save badge and savings text |
| Keyboard nav | All interactive elements reachable and operable via keyboard |
| Reduced motion | `prefers-reduced-motion` block in CSS |

---
---

# File Index

| File | Purpose |
| --- | --- |
| `index.html` | Pricing page markup |
| `src/main.js` | All interactive behaviour — toggle, currency, FAQ, modal |
| `src/style.css` | Tailwind v4 config, design tokens, component classes |

---
---

# Setup

```bash
npm install
npm run dev    # start dev server
npm run build  # production build
```