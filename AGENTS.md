# AGENTS.md

## Project purpose

Build “Essen – Meine Stadt,” a responsive and accessible city portal for Essen. Treat `SPEC.md` as the product baseline. Do not invent external facts, events, or municipal data; use clearly labeled placeholders until a trustworthy source is connected.

## Stack

- React 19 and TypeScript
- Vite with the React Compiler
- Tailwind CSS through `@tailwindcss/vite`
- DaisyUI for reusable UI primitives
- TanStack Router for client-side routing

## Working conventions

- Keep TypeScript strict and prefer small, focused components.
- Use semantic HTML before adding ARIA attributes.
- Use Tailwind utilities and DaisyUI theme tokens; avoid new global CSS unless it defines a genuine global rule.
- Keep route definitions type-safe. Add new routes to the route tree in `src/router.tsx`, or migrate deliberately to TanStack file-based routing when the route count makes that worthwhile.
- Write user-facing content in German unless the task says otherwise. Keep code identifiers and developer documentation in English.
- Design mobile-first and verify the interface at narrow and wide viewport sizes.
- Do not commit secrets, credentials, generated build output, or environment-specific files.

## Commands

- `npm run dev` — start the local development server
- `npm run build` — type-check and create a production build
- `npm run lint` — run ESLint
- `npm run preview` — preview the production build

## Validation

Before handing off a change, run `npm run lint` and `npm run build`. For UI work, also inspect the affected screens in a browser and check keyboard navigation, responsive layout, empty/error states, and browser console errors.

## Documentation

Update `SPEC.md` when product scope, requirements, or key technical decisions change. Update this file when development workflow or repository-wide conventions change.
