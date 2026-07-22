# Essen – Meine Stadt: Product Specification

## Product vision

“Essen – Meine Stadt” is a responsive city portal that helps residents and visitors discover useful places, local stories, events, and practical information about Essen and its context within North Rhine-Westphalia (NRW) in one approachable interface.

## MVP goals

- Present a clear, welcoming overview of Essen.
- Limit all editorial content to Essen and North Rhine-Westphalia.
- Let users browse city content by topic and navigate to detail pages.
- Provide useful content on mobile, tablet, and desktop.
- Establish an accessible, maintainable foundation for later data integrations.

## Initial information architecture

1. **Home:** introduction, featured content, and shortcuts to important topics.
2. **Discover:** places and stories grouped by category.
3. **Events:** upcoming local events with dates and locations.
4. **Service:** practical city information and useful external links.
5. **About:** purpose, editorial responsibility, and data sources.

Only Home and About are included in the initial technical scaffold. The remaining sections are planned product work.

## Core user stories

- As a resident, I can quickly find current local information.
- As a visitor, I can discover notable places and activities.
- As a mobile user, I can navigate and read all content without horizontal scrolling.
- As a keyboard or assistive-technology user, I can understand and operate the interface.

## Functional requirements

- Client-side navigation must use TanStack Router.
- User-facing content must be provided in German only.
- Every place, story, event, service, and external link must relate directly to Essen or North Rhine-Westphalia.
- Content about locations outside North Rhine-Westphalia is out of scope.
- Every route must have a clear page heading and useful document content.
- Unknown URLs must show a helpful not-found state with a path home.
- Content models should accommodate a title, summary, category, location, image, source, and optional date range.
- External claims and event information should identify their source and last-updated date once real data is introduced.

## Quality requirements

- Use TypeScript with strict checking and avoid `any` unless justified.
- Use Tailwind CSS utilities and DaisyUI components for the shared visual system.
- Use the DaisyUI light theme exclusively; do not follow the operating-system dark-mode preference.
- Meet WCAG 2.2 AA expectations: semantic landmarks, keyboard access, visible focus, sufficient contrast, and meaningful alternative text.
- Keep primary pages usable from 320 px viewport width upward.
- `npm run build` and `npm run lint` must pass before changes are considered complete.

## Technical foundation

- React 19 with the React Compiler
- TypeScript and Vite
- Tailwind CSS using the Vite plugin
- DaisyUI
- TanStack Router with a code-based, type-safe route tree

## Out of scope for the scaffold

- Authentication or user accounts
- A content-management system or database
- Live event, map, weather, or municipal API integrations
- User-generated content and moderation
- Production analytics, deployment, or localization

## Open product decisions

- Primary audience priority: residents, visitors, or both equally
- Editorial ownership and approved data sources
- Whether maps, saved places, search, and personalization belong in the MVP
- Hosting, analytics, privacy, and cookie-consent requirements

## Definition of done for a feature

A feature has typed implementation, responsive and accessible states, loading/empty/error states where relevant, appropriate tests, updated documentation, and passing build and lint checks.
