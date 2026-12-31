# ShiftMukti

Universal Workforce Management & Intelligent Shift
Optimization Platform.

## Overview

ShiftMukti helps organizations manage employee leave,
shift coverage, workforce availability, and fair
compensation through intelligent workforce optimization.

The platform supports different industries through
configurable departments, duties, skills, and policies.

## Planned core features

- Employee leave management
- Skill-based workforce matching
- Employee availability management
- Direct and split duty coverage
- Accept, decline, and counter offers
- Automatic gap recovery
- Time redistribution
- Skill Domino optimization
- Safe task rescheduling
- Manager approval and gap resolution
- Employee benefit wallet
- Workforce analytics

## User Roles

### Employee

- View schedule and profile
- Apply for leave
- Manage availability
- Respond to coverage invitations
- Track leave status
- View benefits and activity history

### Manager

- Manage employees, duties, and rosters
- Review leave requests
- Run workforce optimization
- Manage coverage plans
- Resolve uncovered gaps
- Approve or decline leave
- Verify duty completion
- View workforce analytics

## Technology Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- shadcn/ui
- Supabase
- PostgreSQL
- Supabase Auth
- Zod
- Recharts
- Vitest
- Playwright

## Getting Started

### Prerequisites and current scope

SEU CS SPARK hackathon project aligned with SDG 8. One Next.js application will use one shared Supabase database. The optimizer interface belongs in the Manager Portal. There is no Admin Portal in scope.

Use Node.js with npm (validated locally on Node 24.11.0). The home page is still the starter page. Unit tests and fixtures work without Supabase credentials. Portal routes, API handlers, optimizer, production authentication and database integration are pending.

### Clone the repository

```bash
git clone https://github.com/sarkerabid21/shiftmukti.git
cd shiftmukti
```

### Install dependencies

```bash
npm ci
```

### Configure environment variables

For future Supabase integration, create .env.local from .env.example.

Required variables for Supabase integration:

- NEXT_PUBLIC_SUPABASE_URL
- NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY

SUPABASE_SECRET_KEY is restricted to trusted
server-side operations when required.

Never commit environment secrets.

### Start development server

```bash
npm run dev
```

Open http://localhost:3000.

## Target project structure (includes placeholder directories)

```text
src/
  app/
    employee/
    manager/
    api/
  components/
    ui/
    shared/
  modules/
    employee/
    manager/
    optimizer/
  contracts/
  lib/
    auth/
    supabase/
  mocks/

supabase/
  migrations/

docs/
tests/
scripts/
```

## Working with the foundation

Import shared types and schemas from `@/contracts`. Use `@/mocks` in previews and tests. For development previews only, import `getMockUser` from `@/lib/auth/mock-session` with EMPLOYEE or MANAGER. This helper does not authenticate requests. Use `mockManagerLeaveRequests` for manager previews.

The fixed Asia/Dhaka fixture on 5 January 2027 covers 180 of 240 requested minutes. The noon hour remains open. Keep the fixture clock independent of today. Production IDs must be database-generated UUIDs.

Member 1 owns employee full stack and foundation, Member 2 manager full stack and shared UI, and Member 3 optimizer engine, interface, schema and seed data. See the team workflow before changing shared contracts.

## Development Branches

| Branch | Purpose |
|---|---|
| main | Stable release |
| develop | Integration |
| feature/employee | Employee Portal |
| feature/manager | Manager Portal |
| feature/optimizer | Optimizer and Database |

## Testing

```bash
npm test
npm run typecheck
npx eslint .
npm run build
```

## Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [API Contracts](docs/API_CONTRACTS.md)
- [Team Workflow](docs/TEAM_WORKFLOW.md)
- [Business Rules](docs/BUSINESS_RULES.md)

## Demo Organization

NovaTech Customer Services Ltd.

Industry: BPO / Customer Support

The demo organization is an example configuration.
The platform is designed to support multiple industries.

## Development Status

Foundation phase.

Shared contracts, mock data, permission helpers,
and initial unit tests are available.

Database integration, actual authentication,
portal implementation, and optimizer logic
are under development.

## Sustainable Development Goal

SDG 8: Decent Work and Economic Growth.

ShiftMukti aims to promote fair workload distribution,
voluntary coverage, employee flexibility, and
accountable workforce management.