# madcreative — build plan

**Based on:** `madcreative-operating-manual.md` (last updated 07/12/2026). The manual is the master doc; this plan says how and in what order to build what it describes. If they disagree on *what* the service does, the manual wins. §9 lists the places where what's been built so far already differs from the manual, so the manual can be updated.

**Written:** 07/12/2026 · **Owner:** Andrew

---

## 1. Where we are now

| Done | Notes |
|---|---|
| Marketing site (this repo) | React + Vite, every page prerendered to static HTML. Home, About, Journal (35 pages incl. articles and projects), Privacy. Real imagery imported from wearemadcreative.com. Accessibility (axe) clean; Lighthouse 96–100 |
| `site-config.json` | Already in `public/`, matching manual §4. The site reads it at build time and serves it at `/site-config.json`, with CORS allowed for `portal.wearemadcreative.com` |
| Hosting | Cloudflare **Workers with static assets** (not Pages), deployed by Workers Builds from GitHub `main` |
| Test domain | `madcreative.online` (DNS now on Cloudflare), `noindex` on the test addresses. `wearemadcreative.com` is still the old site on 20i |
| "Client login" | In the header, greyed out until the portal is live (`links.clientLoginEnabled`) |

Nothing of the portal, the agents, Stripe or the customer-site template exists yet.

## 2. Decisions needed before building

The first four block Phase 0. Recommendations are given so each can be a quick yes or no.

| # | Decision | Recommendation | Why |
|---|---|---|---|
| D1 | Database (manual §11) | **Cloudflare D1** with Drizzle ORM | Everything else is on Cloudflare; small per-tenant data; no server to run. Move to Postgres (via Hyperdrive) only if reporting outgrows it |
| D2 | Email sending (manual §11) | **Cloudflare Email Service** for sending; **Email Routing** for inbound. Postmark as the fallback | One vendor, one bill; inbound and outbound in the same Worker |
| D3 | Portal domain (manual §11) | `portal.wearemadcreative.com` (already in the code). Use `portal.madcreative.online` until the main domain moves | A Worker can only take a custom domain whose DNS is on Cloudflare, so the portal needs `wearemadcreative.com`'s DNS moved first (see P0-2) |
| D4 | Customer sites on Workers or Pages | **Workers with static assets**, as this site already is | Cloudflare now steers new projects to Workers; one deploy model for us and every customer. Manual §2.3/§2.1 say Pages and need updating |
| D5 | When a change is "used" | Counted when the customer **accepts the scope** (before work starts); given back if the request is abandoned before a preview | The manual says the agent tells them the count first, but not when it's taken from the allowance |
| D6 | One-off build fee (manual §11) | Needed before Phase 1 Checkout. Suggest a Stripe one-off price added to the first Checkout | Pilot customers can be set up by hand until it's decided |
| D7 | Who can see previews | Unguessable preview URLs with `noindex`, opened from the portal. No login on the preview itself | Customers' staff need to view them on phones; Cloudflare Access would make them sign in twice |
| D8 | Agent models | Claude **Opus 5.5** for Orchestrator and Builder; **Haiku 5.5** for Intake and Comms; **Sonnet 5.5** for QA | Keeps cost per change down where the work is simple. Revisit with the cost-per-site figures from P1-9 |

## 3. What gets built (repos)

| Repo | Contents | Deploys to |
|---|---|---|
| `wearemadcreative` (this one) | Marketing site | Worker, `wearemadcreative.com` |
| `madcreative-platform` (new) | One repo with npm workspaces: `portal` (React + Vite front end and its Worker API), `agents` (Agent SDK code and prompts), `shared` (DB schema, config types, `site-config.json` loader), `workers` (stats, uptime, email intake, queue consumers) | Portal Worker, cron Workers, D1, Queues, R2 for uploads |
| `madcreative-site-template` (new) | GitHub template repo every customer site starts from: React + Vite + prerender (taken from this repo), `brief.md`, `wrangler.jsonc`, Web Analytics snippet, a reusable workflow call into `madcreative-platform` | Copied per customer |
| `<customer>-site` (one per customer) | Created from the template at onboarding | Worker per customer on their own domain |

**Agent run, end to end (manual §2.1):** portal or inbound email → Cloudflare Queue → consumer Worker records the request and triggers a GitHub Actions `repository_dispatch` on the customer repo → the workflow runs the Agent SDK with only that repo checked out → Builder pushes a branch → Workers Builds produces the preview URL → QA runs (build, axe, screenshot diff, risk score) → result posted back to the portal API → Comms emails the customer → approval in the portal → plain code merges to `main` → Workers Builds deploys.

## 4. Phase 0 — Foundations (about 2–3 weeks)

Everything Phase 1 depends on. No customer-facing features.

| # | Task | Done when |
|---|---|---|
| P0-1 | Fix automatic builds: Cloudflare GitHub app has access to the repos; pushes to `main` build without a manual start | A push builds by itself |
| P0-2 | Move `wearemadcreative.com` DNS to Cloudflare (same steps as `madcreative.online`; copy mail records first) | Zone active, email still arriving, old site unchanged |
| P0-3 | Switch on preview URLs for branch builds. They need the `workers.dev` address enabled, which was switched off on 07/12/2026; the `noindex` rule already covers it | A branch push gives a working preview URL |
| P0-4 | Create `madcreative-platform` with D1, Queues, R2, Workers Builds, lint, typecheck and tests in CI | Empty portal deploys to `portal.madcreative.online` |
| P0-5 | DB schema (manual §7 tables) with a `tenant_id` on every row and one query helper that always filters by it; migrations | Schema migrates; a test proves one tenant can't read another's rows |
| P0-6 | Auth: email magic link + passkey (Better Auth on D1), 30-day trusted sessions, re-auth for billing and users, roles from manual §5.2, logged admin impersonation | Owner, team member and admin can each sign in |
| P0-7 | `madcreative-site-template` from this repo's build setup, with `brief.md` and a sample "Harbour Street Bakery" site | A new repo from the template builds and deploys |
| P0-8 | Agent sandbox: one reusable workflow, a fine-grained GitHub token per customer repo, path allow-list and maximum diff size checked in plain code after the agent runs | A test request that touches a forbidden path is refused |
| P0-9 | Shared portal shell: sidebar component and page frame from the canvas board "Component — portal sidebar", reading `site-config.json` | Shell renders on mobile and desktop, axe clean |

## 5. Phase 1 — Pilot (about 6–8 weeks; manual §8)

Three pilot customers. **Andrew approves every change before the customer sees it.** Exit: 3 pilots using it weekly.

| # | Task | Notes |
|---|---|---|
| P1-1 | Stripe: products for the three plans, Checkout, subscriptions, webhooks into the portal (signature-checked, idempotent), Stripe Tax for UK VAT | Prices read from `site-config.json`; Stripe price IDs stored next to them |
| P1-2 | Email intake: Email Routing → email Worker → verify sender against `users` → queue | Treat every email as untrusted input (manual §2.4) |
| P1-3 | Orchestrator + Intake & triage + Builder + Comms agents, each with only the MCP tools it needs | Andrew-approval gate on for everything |
| P1-4 | QA reviewer: build, axe, Playwright screenshots at 375/768/1440 with a visual diff, risk score | Re-use the QA scripts from this repo's build |
| P1-5 | Portal page 1 **Dashboard** | Health, last deploy, requests in flight with waiting preview pinned, allowance, "Request a change" |
| P1-6 | Portal page 3 **Requests and chat** (chat, uploads to R2, request list, emailed requests in the same thread, "Talk to a person") | Chat streams from the Orchestrator |
| P1-7 | Portal page 4 **Preview and approve** (device views, before/after slider, plain-English summary, approve or request changes; 14-day approval links) | Approve → merge → deploy is plain code, never an agent |
| P1-8 | Portal page 6 **Billing**, Phase 1 version: plan, allowance, link to the Stripe Customer Portal | Top-ups come in Phase 2 |
| P1-9 | Basic stats: Web Analytics `siteTag` per site, nightly pull into `stats_daily`, uptime and SSL check every 5 minutes; cost per site and per change logged | Feeds the Dashboard snapshot |
| P1-10 | Admin view (minimal): list of tenants and the approval queue for Andrew | Full admin view is Phase 3 |
| P1-11 | Turn on "Client login" on the marketing site (`clientLoginEnabled: true`) | Only when the first pilot is live |
| P1-12 | Launch checks: OWASP top 10 review, WCAG 2.2 AA, Dashboard under 2 s on 4G, GDPR DPA in sign-up, audit log on every approval and deploy | Gate for inviting pilots |

## 6. Phase 2 — Retention (about 6–8 weeks)

Exit: 70% or more of customers logging in monthly.

| # | Task |
|---|---|
| P2-1 | Portal chat becomes the main channel; email stays as a fallback |
| P2-2 | Plan tiers enforced; top-up pack (one-off Stripe price); pay-as-you-go overage through Stripe Billing Meters; failed-payment banner pauses changes but keeps the site live |
| P2-3 | Customers approve content changes themselves; the risk score decides what still goes to Andrew |
| P2-4 | Page 2 **Site stats** in full: ranges, comparison, top pages/referrers/countries/devices, Core Web Vitals, threats (Pro only), CSV and PDF export, table alternative for every chart |
| P2-5 | Monthly report on the 1st, written by the assistant, emailed as a link |
| P2-6 | Page 5 **Change history** with rollback (creates a new request) |
| P2-7 | Page 7 **Brand and brief**, saving a version per edit, written back to `brief.md` in the customer repo |
| P2-8 | Page 8 **Account and settings** and Page 9 **Help** (both need little new back end) |

## 7. Phase 3 — Scale (about 6–8 weeks)

Exit: a new customer goes live without Andrew's involvement.

| # | Task |
|---|---|
| P3-1 | Page 10 **Onboarding**: plan and Checkout, brief questionnaire, uploads, domain connection, first draft built by the Onboarding agent, review, then Dashboard |
| P3-2 | Team roles and invitations; owner chooses who can approve |
| P3-3 | Monthly insight on the Site stats page with "request this change" |
| P3-4 | Admin view across all tenants; margin dashboard (revenue against agent and hosting cost per site) |
| P3-5 | Closure with buy-out (tiers from `site-config.json`), data export, site taken offline or handed over |
| P3-6 | Ops monitor agent: weekly report on uptime, SSL, form failures and cost per site |

## 8. Running through every phase

- **Tenant isolation:** every query goes through the tenant-scoped helper (P0-5); a test suite tries cross-tenant access on each API route.
- **Agent safety:** emails, chat and uploads are untrusted; agents never hold Stripe write access, merge rights or deploy rights; every agent action goes in `audit_log`.
- **Testing:** unit tests for billing and usage maths; Stripe webhooks tested with the Stripe CLI; Playwright plus axe on every portal page; a fixed set of sample requests replayed against the agents before each prompt change.
- **Config:** prices, allowances and policy wording only ever come from `site-config.json`. A test fails if a price appears hard-coded in a screen.
- **UK English**, DD/MM/YYYY, GBP including VAT; no phone number anywhere.

## 9. Where the build already differs from the manual

| Manual says | Actually | Suggested manual update |
|---|---|---|
| Hosting on Cloudflare **Pages** (§2.1 step 7, §2.3, §7) | This site runs on **Workers with static assets**; customer sites should match (D4) | Replace "Pages" with "Workers" |
| Preview URLs (§2.1 step 4) | Need `workers.dev` switched on; it's currently off | Note that previews live on `workers.dev` with `noindex` |
| Stats: Pages has no uptime figure (§6) | Still true on Workers; the 5-minute cron check stands | Change "Pages" to "Workers" |
| Portal domain open (§11) | Code already assumes `portal.wearemadcreative.com` | Close the question once D3 is agreed |

## 10. Risks

| Risk | Mitigation |
|---|---|
| Agent makes a wrong or unsafe change | Andrew approves everything in Phase 1; path and size limits in plain code; preview and QA before any customer sees it; rollback in Phase 2 |
| Prompt injection through email or chat | Sender verified; content passed to agents as data; agents have no tools outside the one repo |
| Agent cost per change higher than the price allows | Cost logged per run from P1-9; model mix (D8) tuned before Phase 2 pricing is enforced |
| Customer domains not on our Cloudflare account | Request, bandwidth and threat stats only work for zones we hold (manual §6); onboarding offers to move DNS, otherwise those stats are hidden |
| Timeline | Estimates assume one developer working with Claude Code; each phase ends with its exit criteria, not a date |

## 11. Next steps

1. Agree D1–D4 (database, email, portal domain, Workers vs Pages).
2. Do P0-1 to P0-3 (builds, DNS for `wearemadcreative.com`, preview URLs): these are dashboard settings, not code.
3. Create `madcreative-platform` and start P0-4.
