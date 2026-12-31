# ShiftMukti Architecture

## Architecture Overview

ShiftMukti uses a modular architecture within
a single Next.js application.

## Application Layers

### Presentation Layer

- Employee Portal
- Manager Portal
- Optimizer interface within Manager Portal
- Shared UI components

### API Layer

- Employee API
- Manager API
- Optimizer API

### Business Logic Layer

- Employee services
- Manager services
- Workforce optimization engine
- Policy validation
- Coverage recovery
- Benefit calculation

### Data Layer

- Supabase PostgreSQL
- Supabase Authentication
- Row Level Security
- Database transactions

## Module Ownership

Member 1:
Employee Portal and shared project foundation.

Member 2:
Manager Portal and shared UI design.

Member 3:
Optimizer engine, database schema,
seed data, and optimizer interface.

## Shared Contracts

All modules must use the shared TypeScript
contracts available in src/contracts.

API responses must follow:

```typescript
type ApiResponse<T> =
  | { success: true; data: T }
  | {
      success: false;
      error: {
        code: string;
        message: string;
      };
    };
```

## Coverage Recovery Pipeline

1. Validate leave request.
2. Identify affected assignments.
3. Find eligible employees.
4. Generate direct or split coverage.
5. Collect employee responses.
6. Reserve accepted coverage.
7. Rematch uncovered gaps.
8. Attempt time redistribution.
9. Attempt Skill Domino.
10. Attempt safe task rescheduling.
11. Escalate unresolved gaps.
12. Obtain manager approval.
13. Update roster atomically.
14. Verify duty completion.
15. Award eligible benefits.

## Security Requirements

- Server-verified authentication.
- Role-based authorization.
- Organization-level data isolation.
- Employee resource ownership validation.
- Manager reporting-scope validation.
- Row Level Security.
- Server-side input validation.
- Audit logging.
- Protected environment secrets.

Mock identities are for development UI previews only.

## Database Design

The database must support configurable organizations,
departments, employees, skills, duties, shifts,
leave requests, coverage plans, invitations,
approvals, gap tickets, and benefit transactions.

Database migrations and seed data are maintained
by Member 3.

## Integration Requirements

- No manual database ID entry.
- Database-generated UUIDs.
- Timezone-aware timestamps.
- Shared API contracts.
- Version-aware coverage updates.
- Atomic roster approval.
- Duplicate benefit prevention.
## Phase 1 implementation boundary

SEU CS SPARK uses one Next.js app and one shared Supabase database design. The layers above describe the target. Only the scaffold, UI primitives, shared contracts, selected Zod schemas, permission helpers, fixtures and unit tests exist. Routes are placeholders. The optimizer belongs inside the Manager Portal. No Admin Portal is in scope.

## Planned request flow

1. A portal selects server-issued references and sends JSON to its App Router route handler in src/app/api. Keep privileged clients and secrets server-side.
2. Verify the session, load trusted membership and check permission, organization and ownership. For managers, managesEmployee currently permits only same-organization direct reports. Recheck every affected relationship, including nested reads and analytics.
3. Parse the payload using the shared schemas. The owning service loads authorized records under RLS, checks policy and consent, and calls the optimizer only with required data. Project leave records through serializeManagerLeave and exclude private notes from ancillary fields. The optional error.details field is restricted to safe metadata.
4. For writes, bind the leave, current plan, slots and invitations in one transaction. Compare the current ID and version, preserve reservations and reject stale writes. Approval of leave and authorization to publish roster changes are independent. Publish only valid operational changes atomically. Verify completion before recording unique benefit awards.
5. Return ApiResponse<T>. Refresh conflicted state before resubmission. Audit outcomes without private notes or credentials.

## Integration boundaries

Member 1 owns Employee Portal full stack and foundation. Member 2 owns Manager Portal full stack and shared UI. Member 3 owns optimizer interface, engine, database schema and seeds. Develop against deterministic fixtures behind module boundaries, then replace reads with authorized services. Never pass preview identities into production handlers. Readable mock IDs do not cross the UUID boundary.

See [API contracts](API_CONTRACTS.md) for version and error handling, [business rules](BUSINESS_RULES.md) for transitions and [workflow](TEAM_WORKFLOW.md) for coordination.
