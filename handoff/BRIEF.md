# madcreative home page: build brief

**For:** Claude Code in VS Code (or any developer)
**Design:** R3 B "Soft Power", approved 30/11/2026
**Live design reference:** https://claude.ai/artifact/82yRqUHsS8TSgnGCJ8w7TZ (page "R3 B — Customer portal", first frame "Home page")
**Master spec:** "madcreative operating manual" in the Wearemadcreative Claude project. It wins on any conflict.

---

## 1. What to build

A single responsive home page for **madcreative**, a Kent creative studio selling websites, design, marketing and mentoring to ambitious small businesses. It's a premium pastel studio look, with glossy 3D-style shapes, big two-tone headlines and widely spaced section labels.

- The hero has **four shapes that drift gently and move away when tapped**.
- The page must be production-quality: accessible, fast, mobile-first and in UK English.

## 2. Stack and project setup

- **React + Vite + TypeScript**, matching madcreative's other sites. Deploy to **Cloudflare Pages**.
- **Plain CSS** using the custom properties in `src-reference/design-tokens.css`. CSS Modules per component is fine, and so is Tailwind if the repo already uses it. Keep the token names either way.
- **Font:** Inter Tight from Google Fonts, weights 400, 500, 600 and 700, with `display=swap`. Self-host it if you prefer.
- **No UI library is needed.**
- **Config:** copy `config/site-config.json` to `public/site-config.json`.
  - It is the **single source of truth** for prices, hours, email and policies across the site and the customer portal.
  - Read it at runtime, or import it at build time. **Never hard-code** any value it holds.
  - On this page, the Mentoring price and the contact email come from it.

### Pack contents

| Path | Use |
|---|---|
| `BRIEF.md` | This brief |
| `reference/home-design-source.dc.html` | The approved design as built on the design canvas. Its inline styles are the exact spec. It's a prototype format, so don't ship it: read it for values. |
| `src-reference/design-tokens.css` | Colours, gradients, shadows, type scale and radii, as CSS variables |
| `src-reference/floatingShapes.ts` | Ready-to-use physics for the hero shapes, framework-agnostic with tuned constants |
| `config/site-config.json` | Shared config (see above) |
| `graphics/*.svg` | Orbs, capsule and tile as SVGs, a static hero composition (for the social image, fallback and print), and a favicon |

## 3. Page structure and copy

Build top to bottom. **Use the copy exactly as written.** The `[…]` items are placeholders still to be supplied.

Page container: max-width 1360px, centred, 32px side padding. Background `--mc-bg` (#EFEFEF), text `--mc-ink`, 17px with line-height 1.5.

### 3.1 Header

- **Logo:** the wordmark "madcreative" with a small superscript ®. 24px, weight 700, letter-spacing -0.03em. Links to `/`.
- **Navigation:** a white pill (radius 999px, 6px padding) holding Services · Work · Mentoring · Journal · About. Items are 15px, weight 500, with 8px × 16px padding. The current item is a black pill with white text.
- **Right-hand side:**
  - "Client login", 15px, weight 600, linking to the portal. The URL is still to be decided; the working assumption is `https://portal.wearemadcreative.com`.
  - "Start your project", a black square-cornered button with white text, 14px × 22px padding, weight 600, linking to the contact or discovery call.
- **Mobile:** the navigation collapses to a menu button with an accessible disclosure, and "Start your project" stays visible.

### 3.2 Hero headline

Two-tone H1, 76px, weight 600, line-height 1.02, letter-spacing -0.045em, max-width about 1180px. The grey part is `--mc-ink-muted` and there's a line break after "get":

> A Kent creative studio **[grey:]** where ambitious small businesses get **[line break]** big-brand thinking.

Section padding: 56px top, 28px bottom.

### 3.3 Hero stage (floating shapes)

A rounded panel 620px tall, radius 40px, background `--mc-hero-bg` (#DCE9EC), with `overflow: hidden` and `touch-action: pan-y` so the page still scrolls on phones.

- **Four shapes.** Each is a `<button type="button">` with an `aria-label`, absolutely positioned at left 0, top 0 and moved only by `transform`. Sizes, start positions and looks are in `floatingShapes.ts`.
  - teal sphere (420px)
  - pink sphere (300px)
  - gold capsule (230 × 360px, starts rotated 18°)
  - blue rounded tile (140px, starts rotated -14°)
- **Movement:** use `FloatingShapes` from `src-reference/floatingShapes.ts` unchanged. Wire it in a `useEffect` with the stage ref and the four button refs, and call `destroy()` on unmount.
  - **Drift:** 14–22px per second with a slow wander, bouncing softly off the edges (shapes may hang over an edge by up to 40% of their radius) and off each other.
  - **Click or tap:** the shape glides away from the touch point at a slightly random angle with a little spin. The push is spread over 0.35s so it's smooth rather than a jolt, then it eases back to cruising speed.
  - **Keyboard:** Tab reaches each shape, and Enter or Space nudges it in a random direction.
  - **Reduced motion:** with `prefers-reduced-motion`, there's no drift; nudges still work and settle.
  - **No re-renders:** one `requestAnimationFrame` loop with no React state updates per frame.
- **Mobile:** scale the shape set to the stage. Multiply each shape's `w`, `h`, `r`, `x` and `y` by `k = clamp(stageWidth / 1296, 0.45, 1)` before creating `FloatingShapes`. Rebuild it on a resize of more than 15%.
  - Stage height: 620px on desktop, 480px on tablet, 400px on phones.
- **Overlay along the bottom:** 32px inset, `pointer-events: none` so taps reach the shapes, a flex row that wraps.
  - **Left:** four glass pills reading **Websites · Design · Marketing · Mentoring**. Background `rgba(255,255,255,.65)`, `backdrop-filter: blur(12px)`, 10px × 18px padding, radius 999px, weight 600.
  - **Right:** a black pill with white text, 14px, weight 600, reading **★ Most Enthusiastic Mentor 2025 · Digital Boost**.
- **Fallback:** if JavaScript is off, the shapes sit still at their start positions. `graphics/hero-composition.svg` matches that layout.

### 3.4 Positioning

Two columns, wrapping on mobile, with 56px gap and 120px top / 80px bottom padding.

- **Left:** H2, 56px, weight 600, letter-spacing -0.04em: "Shaping how local brands are seen, trusted, **[grey:]** and chosen."
- **Right:**
  - Intro paragraph, 20px: "Every business is different and deserves a fresh approach. That's why we take time to learn, engage and immerse ourselves in your world before anyone opens a design file."
  - Three columns, 24px gap, 48px above them. Each has a grey number label ("01 —"), a 22px heading at weight 600, and 15px body text in `--mc-ink-soft`:
    - **01 — A fresh approach:** No templates, no recycled ideas. Everything starts from your brief.
    - **02 — Creative craft:** Eye-catching design that engages, makes people smile and sells.
    - **03 — Growth you can see:** Built so customers move from discovery to action.

### 3.5 Services

- **Label:** spaced, centred, uppercase "OUR SERVICES": 15px, weight 500, letter-spacing 0.8em.
- **Rows:** four full-width rows, each a link, divided by 1px `--mc-line` borders. Each row is a 12-column grid with 36px × 24px padding and radius 24px, turning white on hover. Columns: a 52px orb (1), the name at 40px weight 600 (4), the description at 16px in ink-soft (4), and outline tag pills (3) with a 1px black border, radius 999px, 13px text.

| Orb | Name | Description | Tags |
|---|---|---|---|
| teal | Websites | Bespoke, responsive, fully accessible sites with keyword-rich content, managed from inception to launch. | Web design · SEO · Hosting |
| pink | Design | Branding, logos, brochures, billboards, exhibition artwork and illustrated maps. | Identity · Print · Maps |
| gold | Marketing | Social, newsletters, blogs and campaigns built for an AI-filtered world. | Social · Email · Content |
| lavender | Mentoring | Workshops and monthly mentoring, `{mentoring.sessions}` one-hour sessions for `{currency}{mentoring.priceMonthly}` **(from site-config.json, currently 4 sessions for £480)**. | Workshops · 1:1 |

- **Mobile:** each row stacks: orb and name, then the description, then the tags.

### 3.6 Learn-to-launch framework (interactive)

A dark panel: background `--mc-ink`, text #EFEFEF, radius 40px, 72px × 56px padding, two columns.

- **Left:**
  - Label "THE FRAMEWORK": 14px, 0.8em tracking, grey.
  - H2 "Our learn-to-launch framework." at 52px.
  - A **tab list** of five steps. Each tab is a button: 26px, weight 600, with a 1px #333 bottom border and 20px vertical padding. The number is 14px grey. The active tab is white; inactive tabs are #6E6E6E.
- **Right (tab panel):**
  - A 320px orb whose gradient and glow change with the active step, cross-fading over 0.4s.
  - Over it, a glass card: `rgba(255,255,255,.08)` background, `backdrop-filter: blur(16px)`, 1px `rgba(255,255,255,.15)` border, radius 28px, 32px padding. It shows "{num} — {title}" in 14px `--mc-cta-bg`, then the body text at 22px.
- **Accessibility:** use the ARIA tabs pattern, with arrow keys moving between tabs.

| # | Title | Body | Orb / glow |
|---|---|---|---|
| 01 | Learn first. Always. | A no-obligation discovery call about your business, customers, competitors and ambitions, before anyone touches the visuals. | teal / rgba(57,192,196,.45) |
| 02 | Immerse in your world | Keywords, content, photography and a detailed brief. We learn, engage and immerse ourselves until we can speak like you. | pink / rgba(239,178,217,.45) |
| 03 | Find the bold idea | Bespoke design that captures the imagination and translates the brief into something eye-catching, with a purpose. | gold / rgba(233,196,106,.45) |
| 04 | Build with you | We manage the whole project, inception to launch, and keep in regular contact so you always know what's happening. | lavender / rgba(157,171,230,.45) |
| 05 | Grow together | After launch we stay in touch, teach you to manage your new tool, and mentor you as the business grows. | green / rgba(127,211,166,.45) |

### 3.7 Work

- **Label and heading:** "OUR WORK" (spaced label), then the centred H2 "Making Kent brands a little madder." at 56px.
- **Grid:** two columns with 24px gap, one column on mobile.
- **Cards:** each is a link: a 420px-tall image with radius 32px, then a row with the name (26px, weight 600) on the left and the services (14px, ink-soft) on the right.

| Project | Services | Placeholder art until photos arrive |
|---|---|---|
| Royal Engineers Museum | Exhibition, print & illustrated map | teal orb on #DCE9EC |
| Butterstone Pet Boarding | Rebrand, uniform & website | pink capsule on #F4E4EE, rotated -20° |
| Mount Ephraim Gardens | Social, hosting & SEO | gold tile on #F3EEDC, rotated 12° |
| Faversham Unlisted | Website & illustrated map | lavender orb on #E5E8F6 |

- **Images:** use real project photography from the current wearemadcreative.com site. **[Photos still to be supplied.]** Until then, use the placeholder shapes from `graphics/` with a small glass label "Project imagery". Photos need `alt` text, `loading="lazy"` and `object-fit: cover`.

### 3.8 Testimonials

- **Label:** "WHAT CLIENTS SAY" (spaced).
- **Layout:** two white cards with radius 32px and 44px padding. The quote is 26px, weight 500, letter-spacing -0.02em. The caption is 15px with a bold client name.
  1. "Lucy understood our business needs from the off and rolled with it from there. Our Facebook and Instagram platforms are now booming!" — **Mount Ephraim Gardens** · Social media, hosting & SEO
  2. "They listened to us and took our whole business ethos into consideration when building the site and expanding the brand." — **Joe's Bows** · Website, brand & social

### 3.9 Closing call to action

A `--mc-cta-bg` (#A8E1EC) panel with radius 40px, 88px × 56px padding and `overflow: hidden`.

- **Background shape:** a 420px pink orb partly off the top-right corner (right -60px, top -60px), floating gently: translateY -14px over 9s, ease-in-out, alternating, and off under reduced motion.
- **Pill:** a black pill with light text, 14px: "Made by humans in Kent. **Chat with us →**". The link is in `--mc-cta-bg` colour and opens chat or the contact page.
- **Heading:** H2 at 72px, max-width 820px: "Ready for business change? Let's talk."
- **Buttons:**
  - "Book a discovery call": black, square corners, 18px × 26px padding
  - the email address from `site-config.json` `brand.email` (currently hello@wearemadcreative.com): white button, `mailto:` link
- **No phone number anywhere on the site** (decided).

### 3.10 Footer

"© madcreative · Kent, UK" on the left and "Privacy policy" on the right. 14px, ink-soft, 24px top and 48px bottom padding.

## 4. Responsive behaviour

| Breakpoint | Changes |
|---|---|
| ≥ 1200px | As designed |
| 768–1199px | H1 60px, H2 44px, CTA H2 56px. Stage 480px tall. Positioning becomes one column. Services keep the grid with a narrower name column. |
| < 768px | H1 42px, H2 34px, CTA H2 40px, service names 28px, quotes 20px. Stage 400px tall with the shape scale `k`. Navigation in a menu. Every grid is one column. Panel padding 40px × 24px, radius 28px. |

Use `clamp()` for the type sizes where possible.

## 5. Accessibility (WCAG 2.2 AA)

- **Semantics:** a single H1, then H2s in order; landmarks `header`, `nav`, `main` and `footer`; and a "Skip to content" link.
- **Shapes:** these are decorative but interactive, so they're real buttons with labels. Visible focus rings are needed on every interactive element, shapes included (a 3px #111 outline with a 3px offset).
- **Framework tabs:** the ARIA tabs pattern with keyboard support.
- **Contrast:** the grey #8C8C8C on #EFEFEF only reaches about 3:1. That's fine at H1/H2 sizes, but **never use it for body-size text**. Use #4A4A4A or darker instead.
- **Motion:** respect `prefers-reduced-motion` everywhere.

## 6. Performance and SEO

- **Speed:** aim for Lighthouse 95+ on every category. The page should be usable in under 2 seconds on 4G.
- **Assets:** shapes are CSS gradients, so they need no images. Preload the font and lazy-load photos.
- **Title:** "madcreative | Websites, design & marketing for Kent businesses"
- **Meta description:** "Creators and innovators of business change. We build beautiful functional websites, create vibrant marketing strategies, and eye-catching design for our clients."
- **Open Graph image:** render `graphics/hero-composition.svg` to a 1200×630 PNG.
- **Favicon:** `graphics/favicon.svg`.
- **Structured data:** `LocalBusiness` / `ProfessionalService` JSON-LD with the name, email and area served (Kent, UK).
- **Analytics:** Cloudflare Web Analytics. It's cookieless, so no consent banner is needed for it.

## 7. Acceptance checklist

- [ ] Copy matches §3 word for word, in UK English.
- [ ] Prices, email and hours come from `site-config.json`; nothing that file holds is hard-coded.
- [ ] Shapes drift smoothly at 60fps with no layout thrash, tapping sends them away, keyboard nudging works, and reduced motion stops the drift.
- [ ] Page scroll still works when swiping on the hero on a phone.
- [ ] Framework tabs work by mouse and keyboard, and the orb colour cross-fades.
- [ ] Layout holds at 375px, 768px, 1280px and 1440px wide.
- [ ] axe or Lighthouse accessibility scores 100, with no contrast failures.
- [ ] Deploys to Cloudflare Pages from `main`.

## 8. Open items

- Real project photography, pulled from wearemadcreative.com: to be supplied.
- The portal URL for "Client login": portal.wearemadcreative.com is the working assumption.
- Link targets for Services, Work, Mentoring, Journal and About. Is this a single page with anchors, or separate routes?
- Discovery-call booking method: a booking tool, or the contact form or email.

---

## Prompt to paste into Claude Code

> Build the madcreative home page described in `handoff/BRIEF.md` as a new React + Vite + TypeScript project, ready for Cloudflare Pages. Use `handoff/src-reference/design-tokens.css` for every colour, gradient and size, and `handoff/src-reference/floatingShapes.ts` unchanged for the hero shapes. Copy `handoff/config/site-config.json` to `public/` and read prices and the email from it. Treat `handoff/reference/home-design-source.dc.html` (and the live design link at the top of the brief) as the visual spec, but don't ship that file. Follow the copy, responsive rules, accessibility and acceptance checklist in the brief exactly, in UK English. Build the components (Header, HeroHeadline, ShapeStage, Positioning, Services, Framework, Work, Testimonials, ClosingCta, Footer), then run it locally and check it against the acceptance checklist.
