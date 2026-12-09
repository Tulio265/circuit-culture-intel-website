# Circuit Culture Intelligence: website project brief

Read this fully before making changes. It carries the context from the planning chat, which Claude Code cannot see. The existing `AGENTS.md` (Astro dev-server notes) stays as is; this file adds project context.

## Working rules (from the owner, Tulio)
- Direct, informal. Ask clarifying questions before building. Do not assume.
- NO placeholder or fabricated content: no fake clients, testimonials, statistics, projects, addresses, registration numbers or lorem ipsum. If a fact is missing, ask.
- When changing a file, give back the whole updated file, not a diff.
- All on-page copy speaks to the visitor (a business owner, NGO manager or school head) in plain, concise business language. Never mention frameworks, APIs or other technical terms on the site.
- Zero budget: free tools only (Cloudflare Pages free plan, GitHub, YouTube embeds, free fonts). No paid services, no backend, no database.
- Data is limited on the owner's connection: keep dependencies light, optimise images, host video on YouTube, never commit large media.

## The business
- Name: Circuit Culture Intelligence (Malawi). Now a registered business with the Registrar of Business. No registration number has been given, so do not show one.
- Tagline: Technology. Automation. Business Solutions.
- Campaign line: Good ideas deserve smarter solutions.
- Call to action: Have an idea? Let's build it.
- Positioning: a practical technology and business solutions partner, not "just an IT company". Core pitch: "Let Circuit Culture be your outsourced IT department."
- Audiences: SMEs (shops, wholesalers, restaurants, bars), NGOs and development organisations, schools and training centres, entrepreneurs and growing organisations.
- Contact:
  - WhatsApp / phone: +265 992121872
  - Email: circuitculture.intelligence@gmail.com
  - Do not invent a physical address, social media accounts or other contact details.

### Services (six categories, in this order)
1. Business Automation: workflows, orders, notifications, approvals, reporting.
2. Digital Data Collection: surveys, assessments and field data systems (KoboToolbox, CommCare, ODK).
3. Custom Business Systems: POS, inventory, sales and management applications.
4. Websites and Applications: business sites, web apps, customer portals.
5. School and Student Portals: registration, student management, institutional sites.
6. Data and Business Intelligence: dashboards, reporting, insights.
Also a headline offer: payment integration (Mobile Money and bank payments). Circuit Culture handles provider engagement, requirements, onboarding coordination, development, testing, deployment and ongoing support on the client's behalf.

### Claims to avoid
- Never say or imply "government approved", "certified payment provider" or "authorised payment gateway". Business registration is not financial-services authorisation.
- Never imply a payment provider's approval is guaranteed. Providers keep control of merchant approval, commercial terms and compliance.
- A registration line is allowed as a trust signal only, e.g. "Registered business, Malawi". Keep it subtle, not the headline.

## Design direction
- Premium minimalism that looks human-made. Monochrome-leaning, 2 to 3 colours at a time. White background, navy text, electric blue used sparingly for emphasis.
- Palette: midnight navy `#101B2D`, electric blue `#2563EB`, slate grey `#64748B`, white `#FFFFFF`. Light border grey `#CBD5E1` is acceptable for dividers.
- Fonts: Montserrat (or Space Grotesk) for headings, Inter for body. Use free fonts only.
- Consistent line icons, clean grid, generous white space, restrained motion.
- Avoid: glows, neon, random gradients, circuit-board backgrounds, robots or AI-brain imagery, stock photos of people, busy layouts, tiny text.
- Mobile-first. Most visitors will arrive from WhatsApp, Facebook or LinkedIn on a phone.
- Logo: circuit-style "C" mark with the wordmark. Approved SVGs (primary, dark-background, icon) are held by the owner. Ask for them and put them in `public/`. Do not redraw the logo.

## Site structure (decided)
Multi-page Astro site with a shared layout and navigation:
- Home: what we solve, the six services in brief, call to action.
- About: who we are, the registered-business trust signal, how we work (consultation, requirements, development, testing, deployment, support).
- Services: the six categories plus the payment-integration offer.
- Our Work: YouTube-embedded promotional reels only. Two reels exist (brand film, payment integration / outsourced IT). The YouTube links are NOT yet supplied. Build a clean empty state and ask the owner for the links. Do not invent projects or client names.
- Contact: WhatsApp button (`https://wa.me/265992121872`) and an email link. No form at launch.
Every page ends with the call to action: Have an idea? Let's build it.

## Technical state
- Framework: Astro (v7.x), static output. Currently the default starter page at `src/pages/index.astro`.
- Build: `npm run build`, output `dist`. Root directory `/`.
- Repo: `Tulio265/circuit-culture-intel-website` (public, branch `main`). Never commit credentials, keys or private client data.
- Hosting: Cloudflare Pages free plan, deployed from GitHub. The owner was at the Cloudflare dashboard about to connect the repo; framework Astro, build command `npm run build`, output directory `dist`.
- Platform: Windows with PowerShell. Give PowerShell-friendly commands.
- Git: this laptop has a work GitHub account and a personal one. The repo's remote uses the SSH alias `github-personal` (key `~/.ssh/id_ed25519_personal`, passphrase protected). Push as `Tulio265`. Do not change global Git or SSH settings and do not touch the work account's credentials.
- Run `npm run build` before every commit and report the result.

## Motion (built in, keep it restrained)
- Libraries: GSAP (with ScrollTrigger) and Lenis. Install with `npm install gsap lenis`.
- Code lives in `src/scripts/motion.js`, started from `src/layouts/Layout.astro`. Pages opt in with `data-reveal` (single element fades up) and `data-stagger` (children arrive one after another). The home hero, diagram, process steps and progress bar are handled in `motion.js`.
- Rules: premium and restrained. Movement must have a purpose (reveals, the payment-flow diagram, step progress). No glows, no heavy parallax, no pinned or horizontal-scroll sections, no effects that hurt low-end phones.
- Must keep working: respects `prefers-reduced-motion` (no animation, content shown), shows all content if the code fails to start (`motion-failed` fallback in Layout and CSS), touch screens keep native scrolling.
- Do not add libraries beyond GSAP and Lenis without asking.

## Order of work
1. Ask the owner for anything missing: logo SVGs, YouTube links, any wording changes.
2. Build the layout, navigation, footer and the design tokens above.
3. Build the five pages with the content above.
4. Add basic SEO (titles, descriptions, Open Graph), a favicon from the logo icon, and a sitemap if it needs no paid tooling.
5. Check on a phone-width viewport, run the build, then commit with a clear message and push.
6. Walk the owner through connecting Cloudflare Pages if it is not connected yet.
