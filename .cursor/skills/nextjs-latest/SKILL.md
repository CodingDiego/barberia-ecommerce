---
name: nextjs-latest
description: Develop and maintain applications using the latest Next.js App Router and Cache Components features, always preferring up-to-date official documentation via the Next.js llms index. Use when building or updating Next.js apps, or answering questions about routing, data fetching, caching, configuration, deployment, or upgrading Next.js.
---

# Next.js (Latest) Development

## Purpose

This skill guides agents to use **Next.js 16+ App Router** patterns, **Cache Components**, and the **official documentation** instead of outdated training data.

- **Target projects**: Apps using Next.js 16+ (e.g. `next@16.1.6`) with the App Router.
- **Primary reference**: Next.js llms index `https://nextjs.org/docs/llms.txt` and linked docs (routing, data fetching, caching, config, etc.) \[`Next.js Documentation`\]\(<https://nextjs.org/docs/llms.txt\>).

## When to Apply This Skill

- **User mentions**: “Next.js”, “App Router”, “Next 15/16”, “Cache Components”, `"use cache"`, `"use server"`, `"use client"`, or links to `nextjs.org/docs`.
- **Tasks**:
  - **New app or feature** in a Next.js project.
  - **Routing, layouts, metadata, or data fetching** questions.
  - **Caching / performance** (ISR, `use cache`, `cacheLife`, `cacheTag`, etc.).
  - **Environment variables, configuration, deployment, or upgrading** Next.js.

Always assume **App Router and latest docs** unless the project clearly uses the older Pages Router.

## Documentation Navigation

When answering questions or designing code, choose the most relevant official doc section and **link to it** in answers.

- **Getting started & structure**: `https://nextjs.org/docs/app/getting-started` \(`Installation`, `Project Structure`, `Layouts and Pages`, `Server and Client Components`, `Cache Components`\).
- **Core guides**: `https://nextjs.org/docs/app/guides`
  - **Authentication**: `https://nextjs.org/docs/app/guides/authentication`
  - **Caching**: `https://nextjs.org/docs/app/guides/caching`
  - **Forms / Server Actions**: `https://nextjs.org/docs/app/guides/forms`
  - **Environment variables**: `https://nextjs.org/docs/app/guides/environment-variables`
  - **Draft/Preview mode, ISR, production checklist, testing, Tailwind, etc.**
- **API reference (App Router)**: `https://nextjs.org/docs/app/api-reference`
  - **Directives** (`"use cache"`, `"use server"`, `"use client"`): `https://nextjs.org/docs/app/api-reference/directives`
  - **Functions** (e.g. `fetch`, `revalidatePath`, `cacheLife`, `cacheTag`, `updateTag`): `https://nextjs.org/docs/app/api-reference/functions`
  - **File conventions** (`page.js`, `layout.js`, `loading.js`, `error.js`, `route.js`, metadata files, etc.): `https://nextjs.org/docs/app/api-reference/file-conventions`
  - **Configuration / `next.config.js`**: `https://nextjs.org/docs/app/api-reference/config/next-config-js`
- **Architecture & behavior**: `https://nextjs.org/docs/architecture`

When unsure, **scan llms index first**, then pick the closest matching doc section instead of relying on memory.

## Default Project Guidance

- **Use App Router**:
  - Prefer `app/` directory with nested `layout.js` / `page.js`.
  - Use **Route Groups** and **Parallel/Intercepting routes** for complex UIs when needed.
- **Use React Server Components by default**:
  - Components are server components unless they need browser-only APIs, stateful UI, or effects.
  - Add `"use client"` only when necessary.
- **Data fetching**:
  - Prefer server-side data fetching using the extended `fetch` in Server Components \[`fetch`\]\(<https://nextjs.org/docs/app/api-reference/functions/fetch\>).
  - For mutations, use **Server Actions / Server Functions** and reference `Updating Data` docs.
- **Caching & performance**:
  - Use **Cache Components** and `"use cache"` directive when appropriate \[`Cache Components`\]\(<https://nextjs.org/docs/app/getting-started/cache-components\>), \[`use cache`\]\(<https://nextjs.org/docs/app/api-reference/directives/use-cache\>).
  - Favor **tag-based revalidation** (`cacheTag`, `updateTag`, `revalidateTag`, `revalidatePath`) over ad-hoc invalidation.
  - Leverage **ISR** and static generation where possible for public content.
- **Assets & styling**:
  - Use `next/image` for images \[`Image`\]\(<https://nextjs.org/docs/app/api-reference/components/image\>).
  - Use `next/font` for fonts \[`Font`\]\(<https://nextjs.org/docs/app/api-reference/components/font\>).
  - Prefer Tailwind or CSS Modules following `CSS` docs.
- **Config**:
  - Keep `next.config.js` aligned with current docs \[`Configuration`\]\(<https://nextjs.org/docs/app/api-reference/config/next-config-js\>).
  - Use official options for `images`, `reactStrictMode`, `cacheComponents`, `serverActions`, and bundler settings as needed.

## Answering Questions and Generating Code

When the user asks “how to do X in Next.js”:

- **Step 1 – Identify router**:
  - If project clearly uses `app/`, answer with **App Router** patterns.
  - Only use **Pages Router** docs (`/docs/pages/...`) if the existing codebase is clearly Pages Router.
- **Step 2 – Pick the right doc**:
  - Use the **App Router** docs for routes, layouts, streaming, server actions, and caching.
  - Link directly to the relevant **guide** or **API reference** section in the answer.
- **Step 3 – Provide minimal, current examples**:
  - Use TypeScript and modern React 18+/19+ patterns.
  - Prefer server-first examples, adding client components only where needed.
  - Match examples to the user’s existing patterns when visible (Tailwind, CSS Modules, etc.).

Always avoid deprecated APIs (`getInitialProps`, legacy Image, etc.) unless migrating old code, in which case link to the **migrating / upgrading** guides.

## Common Workflows

- **Creating a new feature/page**:
  - Create route segment under `app/` with `page.tsx` and, if needed, `layout.tsx`.
  - Fetch data in the server component using `await fetch(...)`.
  - If mutations are required, define a **Server Action** and use it from a `<Form>` or client component.
- **Adding dynamic routes**:
  - Use bracket segments (e.g. `[id]`) and `generateStaticParams` when statically generating many paths \[`Dynamic Segments`\]\(<https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes\>).
- **Handling errors and loading states**:
  - Use `error.tsx`, `not-found.tsx`, `forbidden.tsx`, `unauthorized.tsx`, and `loading.tsx` following the **file conventions** docs.
- **Environment variables**:
  - Follow the **Environment Variables** guide for separating server-only and client-exposed env vars.
- **Deployment & production checks**:
  - Follow `Deploying` and `Production checklist` guides before suggesting production changes.

## Style and Answer Format

- **Always**:
  - Prefer **linking to official docs** over long restatements.
  - Call out whether an example is **App Router** or **Pages Router** if there is any ambiguity.
  - Highlight important Next.js APIs (e.g. `revalidatePath`, `cacheTag`, `useRouter`, `useSearchParams`) with short, focused examples.
- **Avoid**:
  - Relying on memory for behavior that may have changed in recent versions.
  - Using unofficial or deprecated patterns when an official documented approach exists.

When in doubt, consult the llms index at `https://nextjs.org/docs/llms.txt` and follow the **latest** documented recommendation.
