# Project Requirements

## Initial Barber Shop Website & Ecommerce Skeleton

### Summary
- Set up the initial structure and basic implementation for a modern barber shop website with a future-friendly ecommerce section, using the existing Next.js 16 App Router app.
- Provide a consistent layout, navigation, and page skeletons for core marketing, booking, auth, admin, and customer views, with all business logic and real data stubbed for now.

### Goals
- Define a clear URL routing structure aligned with Next.js App Router conventions.
- Implement a reusable root layout with header, navigation, and footer shared across primary routes.
- Establish a simple but distinct visual direction tailored to a contemporary barber shop + grooming ecommerce brand.
- Create responsive skeleton content for all requested pages so the app is navigable end-to-end.

### Non-Goals
- No real backend integration for appointments, ecommerce, or authentication yet.
- No third-party UI kits, auth providers, or state-management libraries beyond what is already installed.
- No complex dashboards, analytics, or content management; only structural placeholders.
- No payment flow, cart, or checkout implementation at this stage.

### Users & Use Cases
- **Public visitors / new customers**
  - Discover the barber shop, view services and pricing placeholders, learn about the team, and navigate to booking or shopping CTAs.
- **Returning customers**
  - Log in (stubbed), view a basic customer area with placeholders for past appointments and favorites.
- **Shop admins / staff**
  - Access an admin dashboard skeleton to later manage appointments, services, and products.
- **Barber employees**
  - Have individual profile pages discoverable from the team listing.

### URL Routing & Pages
- **`/`**: Landing page (home)
  - Hero section with barber shop + grooming ecommerce branding.
  - Short intro copy and two primary CTAs: **Book Appointment** (link to `/appointments`) and **Shop Products** (for now: link to a featured section on the home page or a placeholder anchor).
- **`/appointments`**: Appointment scheduling page
  - Static form layout with fields for name, contact, service selection, date/time, and notes (no submit behavior or validation logic required beyond basic HTML).
- **`/services`**: Services listing page
  - Sections for categories (e.g. Haircuts, Beard, Grooming Packages).
  - Per-service cards with name, short description, and pricing placeholders.
- **`/about`**: About page
  - Barber shop story section.
  - Team highlight / philosophy placeholder section that can later reuse barber data.
- **`/login`**: Login page
  - Simple, centered login form layout (email/username + password).
  - Optional stub CTA/link to `/signup`.
- **`/signup`**: Sign up page
  - Basic registration form layout (name, email, password, confirm password).
- **`/dashboard`**: Admin dashboard skeleton
  - Layout with sidebar or top nav containing sections for Appointments, Services, Products, and Settings (placeholders only).
  - Main content area shows simple cards or lists indicating where future management UIs will live.
- **`/barbers`**: Barber employee list/view
  - Grid or list of barbers with photo placeholder, name, role (e.g. Master Barber), and a link to each profile.
- **`/barbers/[id]`**: Barber employee profile
  - Profile layout with hero section, photo placeholder, name, role, short bio, specialties, and placeholder for schedule or featured services.
- **`/customer`**: Customer view
  - Basic customer dashboard skeleton, with sections for:
    - Past appointments (placeholder list).
    - Favorites / saved services or products (placeholder list).
    - Account details (static summary).

### Functional Requirements
- **[FR-1] Global layout & theme**
  - Use `app/layout.tsx` as the root layout to wrap all pages.
  - Introduce a site-wide header and footer with consistent styling and responsive behavior.
  - Header includes brand name/logo placeholder (e.g. “Rosario Barbería”) and primary navigation links to `/`, `/services`, `/barbers`, `/about`, `/appointments`, `/customer`, plus auth links (`/login`, `/signup`) positioned appropriately.
  - Footer includes basic shop info (address placeholder), opening hours placeholder, and social/media link placeholders.
- **[FR-2] Visual direction & theme**
  - Build on existing Tailwind 4 setup and CSS variables in `app/globals.css`.
  - Establish a barber-focused palette: dark charcoal / near-black base, warm neutral/off-white background sections, and a single accent color (e.g. copper/gold) for CTAs and highlights.
  - Define consistent typography scale using the existing Geist font variables (or current body font) for headings, body, and small meta text.
  - Ensure dark mode support remains simple and non-buggy if the existing template already toggles colors via CSS variables.
- **[FR-3] Landing page (`/`)**
  - Replace the starter template content in `app/page.tsx` with a barber shop hero (headline, subheading, background tone) plus CTA buttons for **Book Appointment** and **Shop Products**.
  - Add a brief “Why choose us” or featured services strip and a small product teaser section to hint at ecommerce.
- **[FR-4] Appointments page (`/appointments`)**
  - Implement a clean, mobile-friendly form layout with labeled inputs and grouped sections (Customer Info, Service, Date & Time, Notes).
  - Include a disabled or stub “Submit” button with helper text indicating that online booking is coming soon.
- **[FR-5] Services page (`/services`)**
  - Show service categories with headings and simple cards or rows for individual services, including price placeholders.
  - Ensure layout is easy to extend later for dynamic data.
- **[FR-6] About page (`/about`)**
  - Provide sections for shop story, mission/values, and a placeholder for team highlight.
  - Include at least one CTA that routes back to `/appointments`.
- **[FR-7] Auth pages (`/login`, `/signup`)**
  - Implement two simple, consistent auth form layouts (centered card on neutral background).
  - Provide basic input fields and placeholder error/help text areas; the forms do not need to submit anywhere yet.
- **[FR-8] Admin dashboard (`/dashboard`)**
  - Create a layout with persistent nav (sidebar or topbar) and a main content area.
  - Add placeholder sections or cards for Appointments, Services, Products, and Settings.
  - Include clear indicator that this is an admin-only area (even though auth is not wired yet).
- **[FR-9] Barbers list & profile (`/barbers`, `/barbers/[id]`)**
  - `/barbers`: list all barbers using static mock data in the component, laid out in a responsive grid.
  - `/barbers/[id]`: render a profile page using mock data for one barber, showing detailed info and specialties.
  - Link from list items to the appropriate profile routes (stub data is fine even if ids are hard-coded).
- **[FR-10] Customer area (`/customer`)**
  - Provide a simple dashboard layout with sub-sections (cards or columns) for Past Appointments, Favorites, and Account details.
  - Use static placeholder content but keep the structure ready for future dynamic data.
- **[FR-11] Navigation behavior**
  - All nav links must use Next.js `<Link>` components for client-side navigation.
  - The current page should be visually indicated in the nav (e.g. underline, accent color, or subtle background).
- **[FR-12] Responsiveness & accessibility**
  - All pages must be usable on mobile (small viewports) and desktop, using simple responsive Tailwind classes.
  - Maintain good color contrast for text and CTA buttons.
  - Use semantic HTML structure for headings, sections, and forms.

### Non-Functional Requirements
- **Performance**
  - Keep components lean and avoid unnecessary client-side JavaScript; prefer server components where feasible.
- **Dependencies**
  - Do not add new UI libraries, auth providers, or state-management libraries (e.g. Redux, Zustand) at this stage.
  - Use only Next.js, React, existing Tailwind setup, and basic CSS/CSS Modules.
- **Developer experience**
  - All changes must compile and run via `npm run dev` without TypeScript or lint errors introduced by the new code (within reasonable scope).

### Architecture & Design Notes
- **App Router structure**
  - Continue using the default `app/layout.tsx` as the root layout.
  - Create new route folders under `app` for each path:
    - `app/appointments/page.tsx`
    - `app/services/page.tsx`
    - `app/about/page.tsx`
    - `app/login/page.tsx`
    - `app/signup/page.tsx`
    - `app/dashboard/page.tsx`
    - `app/barbers/page.tsx`
    - `app/barbers/[id]/page.tsx`
    - `app/customer/page.tsx`
  - Avoid heavy restructuring (no need for complex route groups yet); keep the tree straightforward.
- **Layout components**
  - Extract a reusable header and footer into shared components (e.g. `app/_components/Header.tsx`, `app/_components/Footer.tsx` or a small `components` directory at the project root) and consume them in `RootLayout`.
  - Consider a simple `Container` / `PageShell` component for consistent max-width and padding across pages.
- **Styling**
  - Continue using `app/globals.css` for global theme variables and Tailwind configuration.
  - Use Tailwind utility classes for layout and spacing while keeping class names readable and minimal.
- **Data stubbing**
  - Use inline static data (arrays/objects) within components for barbers, services, and dashboard summaries until real backends are introduced.

### Subagents & Skills
- **Task 1: Implement global layout, header, footer, and theme**
  - **Subagent**: `frontend-nextjs-expert`
  - **Skills**: `nextjs-latest`, `building-components`, `frontend-design`, `vercel-react-best-practices`
  - **Description**: 
    - Update `app/layout.tsx` to wrap all pages with a new site header and footer.
    - Implement header with brand, primary navigation, and auth links as specified in [FR-1] and [FR-11].
    - Implement footer with shop info placeholders and consistent styling.
    - Refine `app/globals.css` and Tailwind usage to establish the chosen barber shop theme (colors, typography) while remaining simple and easily adjustable.
  - **Acceptance Criteria**:
    - [ ] All pages share the same header and footer.
    - [ ] Navigation links correctly route to the intended pages.
    - [ ] Theme colors and typography feel cohesive and align with a modern barber shop + grooming brand.
    - [ ] `npm run dev` compiles successfully after changes.

- **Task 2: Implement core marketing pages (`/`, `/services`, `/about`)**
  - **Subagent**: `frontend-nextjs-expert`
  - **Skills**: `nextjs-latest`, `frontend-design`, `building-components`
  - **Description**:
    - Replace the starter content in `app/page.tsx` with the new landing page hero, CTAs, and teaser sections described in [FR-3].
    - Create `app/services/page.tsx` for the services listing as in [FR-5].
    - Create `app/about/page.tsx` for the shop story and team highlight placeholder as in [FR-6].
  - **Acceptance Criteria**:
    - [ ] Home page shows barber-specific content with clear CTAs to `/appointments` and the shop teaser.
    - [ ] `/services` displays categories and placeholder pricing in a clean, responsive layout.
    - [ ] `/about` tells a basic story and links back to booking.
    - [ ] All pages load without TypeScript or runtime errors.

- **Task 3: Implement auth page skeletons (`/login`, `/signup`)**
  - **Subagent**: `frontend-nextjs-expert`
  - **Skills**: `nextjs-latest`, `frontend-design`
  - **Description**:
    - Create `app/login/page.tsx` with a simple, centered login form layout.
    - Create `app/signup/page.tsx` with a matching registration form layout.
    - Ensure forms are visually consistent, with clear labels and button styling, but no real auth logic.
  - **Acceptance Criteria**:
    - [ ] `/login` and `/signup` exist and are reachable from the header/nav.
    - [ ] Forms render expected input fields with accessible labels and buttons.
    - [ ] No network calls or auth libraries are introduced; buttons can be no-ops or stub handlers.

- **Task 4: Implement admin dashboard skeleton (`/dashboard`)**
  - **Subagent**: `frontend-nextjs-expert`
  - **Skills**: `nextjs-latest`, `frontend-design`
  - **Description**:
    - Create `app/dashboard/page.tsx` with a dashboard-style layout (sidebar or top nav) and main content area.
    - Add placeholder sections for Appointments, Services, Products, and Settings.
    - Indicate visually that this is an admin/staff area.
  - **Acceptance Criteria**:
    - [ ] `/dashboard` route exists and is styled distinctly from public pages.
    - [ ] Dashboard shows all four placeholder sections.
    - [ ] Layout remains usable on mobile (e.g. stacked or collapsible nav).

- **Task 5: Implement barbers list, profiles, and customer area (`/barbers`, `/barbers/[id]`, `/customer`)**
  - **Subagent**: `frontend-nextjs-expert`
  - **Skills**: `nextjs-latest`, `frontend-design`
  - **Description**:
    - Create `app/barbers/page.tsx` using static mock data to render a responsive list/grid of barber cards.
    - Create `app/barbers/[id]/page.tsx` to display a single barber profile using mock data.
    - Create `app/customer/page.tsx` as a simple customer dashboard with sections for Past Appointments, Favorites, and Account details.
  - **Acceptance Criteria**:
    - [ ] `/barbers` lists multiple barbers with links to individual profiles.
    - [ ] `/barbers/[id]` shows detailed info for a barber, even if data is hard-coded.
    - [ ] `/customer` shows all three dashboard sections with placeholder content.
    - [ ] Navigation to and from these pages works from the header/nav.

- **Task 6: Plan future ecommerce & booking extensions (optional next step)**
  - **Subagent**: `planner`
  - **Skills**: `nextjs-latest`
  - **Description**:
    - Based on the implemented skeleton, design a follow-up plan for:
      - Full appointment booking flow (including backend/API, data model, and customer notifications).
      - Ecommerce flows (product catalog, cart, checkout, and admin product management), aligning with potential integrations (e.g. payments, CMS).
  - **Acceptance Criteria**:
    - [ ] A clear, incremental implementation plan exists for booking and ecommerce features.
    - [ ] Plan respects existing routing and layout decisions and avoids unnecessary rewrites.

### Risks & Open Questions
- Exact brand assets (logo, photography, copywriting tone) are not yet defined; current implementation will use neutral placeholders and can be updated later.
- The eventual backend stack for appointments and ecommerce (e.g. database, payment provider, auth provider) is not yet chosen; routes and components should remain backend-agnostic.
- Access control for `/dashboard` and `/customer` is not yet defined; these routes will be publicly accessible until auth is implemented.
- A dedicated `/shop` or `/products` route is not yet created; currently, the “Shop Products” CTA on the home page will point to an internal teaser section or future route to be defined in subsequent iterations.
-

## Premium Visual Design & Responsive UI System

### Summary
- Elevate the existing barber shop ecommerce UI from a simple Tailwind starter style to a cohesive, premium visual system tailored to a contemporary barber studio and grooming brand.
- Apply a unified dark-biased barber palette, refined typography, and consistent layout patterns across all main pages and shared components to ensure a high-quality, responsive experience on mobile, tablet, and desktop.

### Goals
- Define a clear, brand-appropriate color system (dark shell, warm surfaces, brass accent) and map it into existing CSS variables and Tailwind utilities.
- Standardize typography, spacing, and card patterns via shared components like `PageShell`, `Header`, and `Footer`.
- Upgrade all main UIs (home, services, about, appointments, auth, dashboard, barbers, customer area) to feel like a polished, premium barber shop product rather than a generic template.
- Ensure mobile-first responsiveness and accessibility are preserved or improved during the redesign.

### Non-Goals
- No rebranding decisions around logo, photography, or exact copy tone beyond subtle tweaks for cohesion.
- No introduction of new visual libraries (e.g. component kits) or heavy motion frameworks beyond what is already used.
- No changes to routing, data models, or business logic—only layout, styling, and minor markup refinements for semantics.

### Users & Use Cases
- **Public visitors / new customers**
  - Experience a premium, trustworthy first impression that clearly communicates the shop’s positioning and services on any device.
- **Returning customers**
  - Interact with auth, appointments, and customer areas that feel consistent with the brand and easy to use on phones and tablets.
- **Staff / admins**
  - Use dashboard skeletons that visually signal “admin area” while still fitting the overall brand system.

### Functional Requirements
- **[FR-13] Barber-specific visual system**
  - Define and implement a cohesive palette suitable for a premium barber brand:
    - Dark shell (ink / deep navy) for backgrounds.
    - Warm, muted surfaces and off-whites for content areas.
    - Oxblood-style deep red for selected surfaces and accents.
    - Brass/gold accent for CTAs and highlights.
  - Map this palette into existing CSS variables (e.g. `--background`, `--foreground`, `--muted`, `--muted-foreground`, `--accent`, `--border`, and optional surface tokens) in `app/globals.css` so that Tailwind utilities like `bg-background`, `bg-muted`, `text-foreground`, and `bg-accent` reflect the new system.
- **[FR-14] Shared typography & spacing**
  - Establish a consistent scale for headings, body text, and meta/eyebrow text built on Geist Sans:
    - H1: large page titles and hero headings.
    - H2: section headings.
    - H3: card and subsection headings.
    - Eyebrow labels: small uppercase labels with tighter tracking.
  - Define vertical spacing rules for sections, cards, and grids (e.g. default page padding, section gaps, card padding) and apply them across primary pages.
- **[FR-15] `PageShell` layout standardization**
  - Use `PageShell` as the canonical wrapper for content pages (`/appointments`, `/services`, `/about`, `/login`, `/signup`, `/dashboard`, `/barbers`, `/barbers/[id]`, `/customer` where appropriate).
  - Ensure `PageShell` provides:
    - A consistent page background aligned with the dark shell.
    - A centralized content container (`max-w-6xl` with responsive horizontal padding).
    - A standardized header block (optional eyebrow, H1, description) and content spacing below.
- **[FR-16] Header & footer refinement**
  - Update `app/_components/header.tsx` to:
    - Express the new palette through brand lockup, nav pill treatments, hover/active states, and a subtle backdrop blur.
    - Improve mobile nav behavior (e.g. horizontal scrolling pill row) while preserving accessibility (`aria-current`, focus-visible styles).
  - Update `app/_components/footer.tsx` to:
    - Use the new palette for background and borders (e.g. radial brass glow).
    - Clarify sections (Visit, Social, etc.) with consistent label typography and spacing.
- **[FR-17] Page-level visual refinements**
  - **Home (`/` / `app/page.tsx`)**
    - Implement a more atmospheric hero (dark gradients, brass/oxblood glow, strong left column copy, elevated “today in the chairs” card).
    - Refine “Why Rosario Barbería” and shop teaser sections to feel more editorial and less generic, using updated card styles and backgrounds.
  - **Login & Signup (`/login`, `/signup`)**
    - Share a common auth card pattern (backdrop gradient, elevated card, consistent input and button styles).
  - **Appointments (`/appointments`)**
    - Group form content into clearly defined card panels with improved desktop grid ratios and mobile stacking.
  - **Services (`/services`)**
    - Present service categories as menu-style panels with improved scan-ability and price emphasis.
  - **About (`/about`)**
    - Apply more editorial styling to storytelling, value cards, team panel, and final CTA stripe.
  - **Dashboard, Barbers, Customer**
    - Align cards, sidebars, and listing/profile cards to the shared card and spacing patterns while reinforcing the brand system.
- **[FR-18] Responsiveness & accessibility**
  - Ensure all layouts and visual changes are mobile-first, adapting cleanly at least at `md` (tablet) and `lg` (desktop) breakpoints.
  - Maintain or improve color contrast for all text, CTAs, and important signals, especially against the darker shell.
  - Preserve semantic HTML structure (headings, landmarks, form controls) and ensure focus-visible styles remain clear after styling updates.

### Non-Functional Requirements
- **Design consistency**
  - All updated views should clearly share the same palette, typography, spacing, and card treatments, making the app feel like a single cohesive product.
- **Performance**
  - Avoid heavy new motion libraries; prefer CSS transitions and shadows for perceived depth.
  - Keep client components limited to places where interactivity is required (e.g. header nav) and avoid unnecessary re-renders.
- **Implementation safety**
  - Do not change route structure or core component public APIs unless necessary; focus on className and markup tweaks.

### Architecture & Design Notes
- The palette will be implemented primarily via CSS variables in `app/globals.css` and consumed by Tailwind’s `@theme` mappings so existing utilities continue to work.
- `PageShell` acts as the primary abstraction for page layout and should be the first place to centralize page-level spacing and header patterns.
- `Header` and `Footer` should be treated as key brand carriers; any future brand assets (logo, photography) can be slotted into these components without reworking the layout.
- Dashboard, barbers, and customer views should align visually with marketing pages but can emphasize functional clarity (e.g. stronger card grids, clear section separation).

### Subagents & Skills
- **Task 7: Define detailed visual system & page guidance (completed)**
  - **Subagent**: `frontend-designer`
  - **Skills**: `frontend-design`
  - **Description**:
    - Analyze main pages and shared components and produce a detailed palette, typography, spacing, and per-page layout specification tailored to a premium barber shop brand.
    - Provide implementation-ready Tailwind / utility class stacks and responsive layout patterns for `PageShell`, `Header`, `Footer`, and all primary pages.
  - **Acceptance Criteria**:
    - [x] A clear color palette (including hex values and usage roles) is defined.
    - [x] Typography and spacing rules are documented for headings, body, and meta text.
    - [x] Each main page (`/`, `/login`, `/appointments`, `/services`, `/about`) has concrete guidance (issues + new design + classes).
    - [x] Secondary pages (signup, dashboard, barbers, customer) have concise alignment rules.

- **Task 8: Implement visual system across main UIs**
  - **Subagent**: `frontend-nextjs-expert`
  - **Skills**: `nextjs-latest`, `frontend-design`, `vercel-react-best-practices`, `building-components`
  - **Description**:
    - Update `app/globals.css` to reflect the new palette via CSS variables and Tailwind theme mappings.
    - Refine `PageShell`, `Header`, and `Footer` components to match the shared layout, background, and typography specs.
    - Apply the per-page visual updates to `app/page.tsx`, `app/login/page.tsx`, `app/appointments/page.tsx`, `app/services/page.tsx`, `app/about/page.tsx`, and align secondary pages (`signup`, `dashboard`, `barbers`, `barbers/[id]`, `customer`) with the defined patterns.
    - Verify responsive behavior and visual integrity across mobile, tablet, and desktop for updated views.
  - **Acceptance Criteria**:
    - [ ] Global palette and typography changes are centralized in `app/globals.css` and reflected through Tailwind utilities.
    - [ ] `PageShell`, `Header`, and `Footer` produce a cohesive, premium barber shop frame around all main pages.
    - [ ] Home, services, about, appointments, login, signup, dashboard, barbers, and customer pages visually align with the new system and remain fully responsive.
    - [ ] No new TypeScript or lint errors are introduced by styling and layout changes.
    - [ ] Key interactive elements retain clear focus-visible states and acceptable contrast ratios.

### Risks & Open Questions
- The precise final brand identity (logo mark, photography direction, and extended copy tone) may evolve, potentially requiring minor palette or typography tweaks later.
- Some existing user expectations around the original, simpler UI may need to be managed if the new styling feels significantly more premium or “dark” than before.

---

## Full Site Spanish Translation & CSS Animations

### Summary
- **Part 1**: Translate all user-facing text across the barber shop ecommerce app to neutral, professional Spanish, preserving structure and component logic.
- **Part 2**: Add CSS-only animations that fit the existing dark barber theme—first a designer spec, then implementation by a frontend developer with performance and reduced-motion awareness.
- **Part 3**: Execute in order: translation → designer animation spec → developer implementation; then summarize changed files, animation locations, and new CSS/tokens.

### Goals
- Deliver a fully Spanish-language site (titles, headings, buttons, labels, nav, footer, forms, errors, placeholders, aria-label/title where relevant).
- Introduce subtle, on-brand CSS animations (hero, cards, nav, buttons, scroll-in, transitions) that enhance UX without requiring JavaScript.
- Keep animations performant (transform/opacity), optional `prefers-reduced-motion` support, and ensure they work with the translated layout.

### Non-Goals
- No change to routing, data fetching, or business logic.
- No new animation libraries or JS-driven animation frameworks; CSS-only where possible.
- No translation of code comments, variable names, or internal strings—only user-visible copy.

### Users & Use Cases
- **Spanish-speaking visitors**: Read all labels, CTAs, and content in consistent, professional Spanish (e.g. "Reservar", "Servicios", "Sobre nosotros", "Iniciar sesión", "Registrarse").
- **All users**: Experience subtle motion that reinforces the premium barber brand without distraction or accessibility issues.

### Functional Requirements

#### Part 1 – Translation
- **[FR-T1]** Translate every user-facing string to Spanish in: `app/layout.tsx`, `app/page.tsx`, `app/login/page.tsx`, `app/signup/page.tsx`, `app/appointments/page.tsx`, `app/services/page.tsx`, `app/about/page.tsx`, `app/dashboard/page.tsx`, `app/barbers/page.tsx`, `app/barbers/[id]/page.tsx`, `app/customer/page.tsx`, and all components in `app/_components/` (header, footer, page-shell). Translate any other pages or components that contain copy.
- **[FR-T2]** Preserve existing structure and component logic; only change displayed text (and `aria-label` / `title` where they expose user-facing strings).
- **[FR-T3]** Use neutral, professional Spanish appropriate for a barber shop (e.g. "Reservar", "Servicios", "Sobre nosotros", "Iniciar sesión", "Registrarse").

#### Part 2 – Animations (designer + developer)
- **[FR-A1] Designer**: Propose where animations add the most value (hero, cards, nav, buttons, page transitions, scroll-in effects); define animation style fitting the dark barber theme (subtle fades, gentle slides, light scale/opacity); provide implementation notes: which elements, which CSS properties (opacity, transform, etc.), duration/easing, and whether to use `@keyframes` or transitions; prefer CSS-only, no JS.
- **[FR-A2] Developer**: Implement the designer's animation spec in `globals.css` and/or component-level Tailwind/animation classes; ensure animations are performant (transform/opacity); optionally add `prefers-reduced-motion` handling; ensure no conflict with the Spanish layout.

#### Part 3 – Coordination & Summary
- **[FR-C1]** Execution order: (1) Translation pass → (2) Designer animation spec → (3) Developer implementation.
- **[FR-C2]** Final summary to user: (1) list of files changed for translation, (2) which animations were added and where, (3) any new CSS/classes or design tokens introduced for animations.

### Non-Functional Requirements
- **Translation**: No machine-translation artifacts; tone must feel natural and professional for a barber shop in Spanish.
- **Animations**: No layout shift or jank; prefer `transform` and `opacity`; avoid animating `width`/`height` where possible.
- **Accessibility**: Update `aria-label`/`title` to Spanish where they duplicate visible text; respect `prefers-reduced-motion` if implemented.

### Architecture & Design Notes
- Translation is a copy-only pass; no new components or props beyond text content.
- Animations live in `app/globals.css` (keyframes, utility classes) and/or Tailwind `animation-*` / `transition-*` classes on existing components; no new route or layout structure.

### Subagents & Skills

- **Task T: Full site translation to Spanish**
  - **Subagent**: `frontend-nextjs-expert`
  - **Skills**: `nextjs-latest`, `building-components`
  - **Description**:
    - Translate all user-facing text to Spanish in: `app/layout.tsx`, `app/page.tsx`, `app/login/page.tsx`, `app/signup/page.tsx`, `app/appointments/page.tsx`, `app/services/page.tsx`, `app/about/page.tsx`, `app/dashboard/page.tsx`, `app/barbers/page.tsx`, `app/barbers/[id]/page.tsx`, `app/customer/page.tsx`, and all components in `app/_components/` (e.g. `header.tsx`, `footer.tsx`, `page-shell.tsx`). Scan and translate any other pages or components that contain copy.
    - Preserve structure and logic; only change displayed text and `aria-label`/`title` where relevant. Use neutral, professional Spanish (e.g. "Reservar", "Servicios", "Sobre nosotros", "Iniciar sesión", "Registrarse").
  - **Acceptance Criteria**:
    - [ ] All listed files have user-facing strings in Spanish.
    - [ ] Metadata (title/description) in layout is in Spanish where applicable.
    - [ ] Nav, footer, buttons, form labels, placeholders, and error messages are in Spanish.
    - [ ] No structural or logic changes; app still builds and runs.

- **Task A1: Animation design spec**
  - **Subagent**: `frontend-designer`
  - **Skills**: `frontend-design`
  - **Description**:
    - Propose CSS animations for the site: where they add the most value (hero, cards, nav, buttons, page transitions, scroll-in effects).
    - Define animation style that fits the current barber-shop dark theme (subtle fades, gentle slides, light scale or opacity transitions).
    - Provide concrete implementation notes: which elements, which CSS properties (opacity, transform, etc.), preferred duration/easing, and whether to use `@keyframes` or transitions. Prefer CSS-only (no JS) where possible.
  - **Acceptance Criteria**:
    - [ ] Written spec listing locations (e.g. hero, cards, nav, buttons) and recommended animation type per location.
    - [ ] For each: target elements, CSS properties, duration/easing, keyframes vs transition.
    - [ ] Style is consistent with dark barber theme and non-distracting.

- **Task A2: Implement animations from spec**
  - **Subagent**: `frontend-nextjs-expert`
  - **Skills**: `nextjs-latest`, `frontend-design`, `vercel-react-best-practices`
  - **Description**:
    - Implement the exact animations recommended by the designer in `globals.css` and/or component-level Tailwind/animation classes.
    - Ensure animations are performant (transform/opacity); optionally add `prefers-reduced-motion` check; ensure no conflict with the Spanish layout.
  - **Acceptance Criteria**:
    - [ ] Animations from the designer spec are implemented in the agreed locations.
    - [ ] No layout shift or jank; optional reduced-motion support.
    - [ ] Spanish copy and layout remain correct; app builds and runs.

- **Task C: Coordination and final summary**
  - **Subagent**: (Orchestrator / parent agent)
  - **Description**:
    - Run tasks in order: Task T → Task A1 → Task A2.
    - After Task A2, produce final summary for the user: (1) files changed for translation, (2) animations added and where, (3) new CSS/classes or design tokens for animations.
  - **Acceptance Criteria**:
    - [ ] Summary document or response includes the three requested lists.

### Risks & Open Questions
- Long or dynamic copy (e.g. future CMS content) is out of scope; only current static copy in the codebase is translated.
- If the designer spec references components that were renamed or removed, the developer should map recommendations to the current file structure.
