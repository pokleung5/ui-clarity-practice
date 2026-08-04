# Clarity Practice

A feature-first Angular 20 demo for a psychologist to manage patients, appointments, care notes,
tags, follow-up tasks, and their professional profile.

## Included features

- Dashboard with patient, appointment, and task summaries
- Searchable patient directory with add and edit dialogs
- Routed patient profiles with editable care summaries, notes, and removable tags
- Upcoming/all appointment views with create and modify dialogs
- Open/completed task management with patient links
- Editable psychologist profile and practice preferences
- Fully routed stubs for secure messaging, shared resources, and reports
- Responsive Zard UI interface with Tailwind CSS v4 and locally owned open-code components
- JSON fixture requests with loading skeletons and error states
- Disabled authentication configuration ready for future route guards

## Nx architecture

```text
src/app/                       thin application composition and routing
libs/
├── appointments/              appointment feature
├── dashboard/                 dashboard feature
├── patient-data/              reusable patient state and models
├── patients/                  patient feature
├── profile/                   profile feature
├── settings/                  centralized application settings feature
├── stubs/                     future feature routes
├── tasks/                     task feature
├── core/                      API, authentication boundary, and i18n
└── shared/
    ├── ui-atoms/              Zard UI primitives
    ├── ui-molecules/          reusable composed controls
    ├── ui-organisms/          application-scale UI regions
    ├── ui-foundation/         UI providers and directives
    └── util/                  framework-light utilities
```

Every directory under `libs/` is a tagged Nx project with a public `index.ts` entry point. Features
are lazy-loaded from `app.routes.ts`; cross-library imports use the `@portal/*` APIs.

`@nx/enforce-module-boundaries` checks both scope and layer tags during linting. Atoms cannot import
molecules, organisms, or features; molecules can compose atoms; organisms can compose molecules;
features can consume the shared UI layers and data-access libraries. Shared libraries cannot import
domain features. Domain scope rules and Nx's circular dependency checks prevent feature cycles.

## Feature flags

Application features are enabled centrally in
`libs/core/features/feature-flags.config.ts`. Set a flag in `DEFAULT_FEATURE_FLAGS` to `false` to
remove its navigation and settings entry. Routes use the same flags, so disabled pages cannot be
opened directly. New settings sections should be registered in
`libs/settings/config/settings-sections.config.ts` with their corresponding feature flag.

## Demo data behavior

Initial data lives in `public/data/*.json` and is requested through Angular `HttpClient` at runtime.
Edits are intentionally stored in memory, so refreshing the browser restores the fixture data. A
future backend can replace `DemoApiService` without changing the page-level interaction model.

## Run locally

```bash
pnpm install
pnpm start
```

Open [http://localhost:4200](http://localhost:4200).

## Validate

```bash
pnpm typecheck
pnpm lint
pnpm format:check
pnpm build
```

Nx owns the application targets and local task cache. Inspect the workspace with `pnpm graph`, or
run a target directly with `pnpm nx <target> psychologist-patient-portal`.

## Production boundary

This is a front-end demo and must not be used with real health information. Production use requires
authentication, authorization, encrypted server persistence, audit logging, consent and retention
policies, backups, monitoring, and jurisdiction-specific privacy review.
