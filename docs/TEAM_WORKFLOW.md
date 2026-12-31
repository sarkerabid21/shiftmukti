# Team workflow

ShiftMukti is one Next.js application backed by one shared Supabase database for SEU CS SPARK. The hackathon covers Employee and Manager portals with an optimizer inside the Manager Portal. There is no Admin Portal.

## Ownership

| Owner | Feature branch | Responsibilities |
|---|---|---|
| Member 1 | feature/employee | Employee pages, API and services, shared contracts, auth helpers, fixtures, foundation tests and documentation |
| Member 2 | feature/manager | Manager pages, API and services, shared UI design, portal shell and reusable components |
| Member 3 | feature/optimizer | Optimizer UI inside the manager portal, optimizer API and engine, shared database schema, migrations, policies and seed data |

Coordinate manager navigation with Member 2 and optimizer interfaces with Member 3. Member 1 coordinates shared contract changes with consumers. Agree ownership of production session integration before starting it. Never create separate databases or parallel sources of truth for the portals.

## Development and review

1. Start from reviewed develop changes. Check local status before updating. Preserve local work and resolve conflicts with the relevant owner. Use the assigned feature branch. Reserve main for stable releases.
2. Install from the lockfile with `npm ci`. See the [README](../README.md) for environment setup. Keep secrets out of commits, fixtures, screenshots and logs. Use the installed Next.js guides as directed by AGENTS.md.
3. Review [API contracts](API_CONTRACTS.md) and [business rules](BUSINESS_RULES.md) before coding. Propose a shared change with its request, response, permissions, compatibility impact and test example. Agree changes with affected members before depending on them. Prefer a small shared change merged first.
4. Import types from `@/contracts`, endpoints from API_ENDPOINTS and preview data from `@/mocks`. Keep services in the owning module. Avoid another member's private imports. Coordinate changes to shared components, dependencies and configuration. Use deterministic fixtures and manager-safe projections.
5. Member 3 coordinates migration order, rollback planning, seed mappings, transaction constraints and RLS review. Consumers use returned IDs. Never hard-code fixture IDs in production or edit an applied migration to alter shared history.
6. Keep commits focused and descriptive. Open a feature pull request against develop with scope, changed contracts, test results, known gaps and screenshots for UI changes. Request review from affected owners. Resolve conflicts without overwriting teammate work. Revalidate the integrated result before promoting develop to main.

## Definition of done

Run `npm test`, `npm run typecheck`, `npx eslint .` and `npm run build`. Report failures and untested behavior. Cover success, denied access, invalid input, privacy and concurrency as applicable. Verify the original 240/180/60-minute scenario after fixture changes. For live integration, verify real sessions, tenant isolation, reporting scope, reservation conflicts and duplicate prevention against the shared schema before enabling writes.

Phase 1 supplies contracts and test fixtures only. Portal implementation, database integration, browser tests, deployment and release approval are separate work.
