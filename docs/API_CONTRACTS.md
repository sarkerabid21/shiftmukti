# ShiftMukti API contracts

## Phase 1 status

All 31 paths in `src/contracts/endpoints.ts` are reserved. **No route handlers are implemented.** The tables specify the proposed integration contract. Each type links by name to the exports in `src/contracts/index.ts`. Methods, payload mappings and the roster discriminator below are design decisions for team review. Do not call these paths from a live client yet.

## Transport and access

Use JSON. GET has no body. Lists return arrays in the initial proposal. Pagination, filters and sorting are deferred. Dynamic IDs are encoded by the endpoint registry. Production resource IDs are database-generated UUIDs. Select existing references from authorized records, never ask a user to type an ID. Validate path IDs and payload references independently. Times require ISO 8601 with Z or a numeric offset. Durations are integer minutes.

Each row requires a server-verified session, active membership, organization isolation and the named permission. Employees operate on their own data only. For manager and optimizer calls check reporting scope for each affected person and scope every aggregate. Apply organization and authorized duty/department scope to shared resources. Derive actor, tenant, timestamps, status and new IDs on the server. Use strict input validation and recheck policy in the transaction.

Return `ApiResponse<T>` with HTTP 200 (201 for newly created resources). The last column gives T. Example envelopes follow.

```json
{"success":true,"data":[]}
```

```json
{"success":false,"error":{"code":"STALE_PLAN_VERSION","message":"Refresh the plan before retrying."}}
```

## Employee routes

| Method and path | Permission | Body | Success data |
|---|---|---|---|
| GET /api/employee/dashboard | VIEW_OWN_PROFILE and permissions for included sections | — | EmployeeDashboardData |
| GET /api/employee/profile | VIEW_OWN_PROFILE | — | EmployeeProfileData |
| GET /api/employee/schedule | VIEW_OWN_SCHEDULE | — | EmployeeScheduleData |
| GET /api/employee/leaves | VIEW_OWN_LEAVES | — | OwnLeaveRequest[] |
| POST /api/employee/leaves | CREATE_LEAVE | CreateLeaveInput | OwnLeaveRequest |
| GET /api/employee/leaves/{id} | VIEW_OWN_LEAVES | — | EmployeeLeaveDetails |
| PUT /api/employee/availability | UPDATE_AVAILABILITY | UpdateAvailabilityInput for one interval | EmployeeAvailabilityData |
| GET /api/employee/availability | UPDATE_AVAILABILITY | — | EmployeeAvailabilityData |
| GET /api/employee/invitations | RESPOND_INVITATION | — | EmployeeInvitationData |
| POST /api/employee/invitations/{id}/respond | RESPOND_INVITATION | RespondInvitationInput | RespondInvitationResult |
| GET /api/employee/benefits | VIEW_OWN_BENEFITS | — | BenefitWallet |
| GET /api/employee/history | VIEW_OWN_HISTORY | — | EmployeeHistoryData |
| GET /api/employee/notifications | Employee owner only, dedicated permission pending | — | EmployeeNotification[] |

Leave creation takes startAt, endAt, category, allowPartial, allowAlternativeTime and optional privateNote. Availability takes startAt, endAt and status. Agree overlap handling before enabling writes. A reply includes PlanVersion plus ACCEPT with benefitPreference, DECLINE with declineReason, or COUNTER with startAt, endAt and benefitPreference. Check recipient, expiry, offered choices, policy and slot ownership. Persist only the domain response in InvitationResponse.response.

## Manager routes

| Method and path | Permission | Body | Success data |
|---|---|---|---|
| GET /api/manager/dashboard | VIEW_TEAM and permissions for included sections | — | ManagerDashboardData |
| GET /api/manager/team | VIEW_TEAM | — | ManagerTeamData |
| GET /api/manager/duties | MANAGE_DUTIES | — | ManagerDutyData |
| POST /api/manager/duties | MANAGE_DUTIES | CreateDutyInput | Duty |
| GET /api/manager/roster | MANAGE_ROSTER | — | ManagerRosterData |
| POST /api/manager/roster | MANAGE_ROSTER | {kind: "SHIFT", data: CreateShiftInput} or {kind: "ASSIGNMENT", data: CreateAssignmentInput} | Shift or ShiftAssignment |
| GET /api/manager/leaves | VIEW_TEAM_LEAVES | — | LeaveRequest[] |
| GET /api/manager/leaves/{id} | VIEW_TEAM_LEAVES | — | ManagerLeaveDetails |
| GET /api/manager/coverage/{id} | MANAGE_COVERAGE | — | ManagerCoverageDetails |
| GET /api/manager/gaps | RESOLVE_GAPS | — | CoverageGapTicket[] |
| POST /api/manager/gaps/{id}/resolve | RESOLVE_GAPS | ResolveGapInput | ResolveGapResult |
| POST /api/manager/approvals | APPROVE_LEAVE | ManagerApprovalInput | ManagerApprovalResult |
| POST /api/manager/completions | VERIFY_DUTY_COMPLETION | VerifyDutyCompletionInput | VerifyDutyCompletionResult |
| GET /api/manager/analytics | VIEW_ANALYTICS | — | ManagerAnalyticsData |

Project manager leave records through `serializeManagerLeave` before serialization, including lists, mutations and nested dashboards. Never copy private notes into histories, errors, analytics or optimizer inputs. Gap actions require reason and PlanVersion, with proposedTime only for proposals. Require the underlying permission for each action (e.g. RUN_OPTIMIZER for retry, APPROVE_LEAVE for decisions). Completion requires PlanVersion, coverageSlotId, actualWorkedMinutes and VERIFIED or DISPUTED.

LeaveDecisionInput describes the decision and optional reason. ManagerApprovalInput adds leaveRequestId and PlanVersion, or explicit coveragePlanId null when there is no plan. A leave decision alone never authorizes unsafe roster changes. Return empty updatedAssignments when there is no operational change.

## Optimizer routes

| Method and path | Permission | Body | Success data |
|---|---|---|---|
| POST /api/optimizer/match | RUN_OPTIMIZER | OptimizerMatchInput | OptimizerMatchResult |
| POST /api/optimizer/generate | RUN_OPTIMIZER | OptimizerGenerateInput | OptimizerResult |
| POST /api/optimizer/rematch | RUN_OPTIMIZER | OptimizerRecoveryInput | OptimizerActionResult |
| POST /api/optimizer/redistribute | RUN_OPTIMIZER | OptimizerRecoveryInput | OptimizerActionResult |
| POST /api/optimizer/domino | RUN_OPTIMIZER | OptimizerRecoveryInput | OptimizerActionResult |
| POST /api/optimizer/reschedule | RUN_OPTIMIZER | OptimizerRecoveryInput | OptimizerActionResult |
| POST /api/optimizer/validate | RUN_OPTIMIZER | OptimizerValidationInput | OptimizerValidationResult |
| GET /api/optimizer/plans/{id} | MANAGE_COVERAGE | — | CoveragePlan |

Match reads leaveRequestId. GenerateCoverageInput is the internal minimum. OptimizerGenerateInput adds optional preferredStrategy (initial API accepts DIRECT or SPLIT). Generate only if no current plan exists, checked atomically. RecoverCoverageInput and OptimizerRecoveryInput represent the same leaveRequestId plus PlanVersion at different boundaries. Keep these shapes aligned. OptimizerResult includes candidates, while OptimizerActionResult describes recovery progress. Validation accepts PlanVersion and returns issues with severity, including skill, availability, workload, rest, consent and uncovered gaps. A completed evaluation may return isValid false with HTTP 200.

## Mutation safeguards and failures

PlanVersion means coveragePlanId and positive integer expectedVersion. Read the current plan for the authorized leave, verify all linked resources, compare with `matchesCurrentPlan`, then conditionally write against that same version and increment it atomically. Reject stale, superseded or mismatched plans, including a null claim with an existing plan. Re-read after conflict. Never blindly replay a decision. Reserve accepted slots atomically. Use transaction and uniqueness safeguards for approvals and benefit awards. See [business rules](BUSINESS_RULES.md).

`src/contracts/validation.ts` exports createLeaveSchema, availabilitySchema, respondInvitationSchema, managerApprovalSchema, resolveGapSchema, completionSchema, optimizerGenerateSchema, optimizerRecoverySchema and planVersionSchema. Run safeParse before service calls. These checks cover payload structure only. Database checks, policy validation, route wiring and schemas for duty/roster writes are pending.

Use `API_ERROR_STATUS` in common.ts for all routes. ApiError.code stays string-compatible for existing consumers. Optional details may contain safe field names and issue codes only.

| HTTP | Code | Meaning |
|---|---|---|
| 400 | INVALID_INPUT | Malformed body, ID, interval or missing version |
| 401 | UNAUTHENTICATED | Missing or expired verified session |
| 403 | FORBIDDEN | Role, scope or ownership denied |
| 404 | NOT_FOUND | Resource unavailable in authorized scope |
| 409 | STALE_PLAN_VERSION | Reload current plan before deciding |
| 409 | STATE_CONFLICT | Expired invitation, competing reservation or invalid transition |
| 422 | POLICY_VIOLATION | Consent, eligibility or safety rule failed |
| 500 | INTERNAL_ERROR | Unexpected failure, suppress internal details |

## Deferred interfaces

No agreed endpoints yet for employee administration, duty/roster edits or deletes, cancellation, notification read state, employee acceptance of leave proposals, independent operational sign-off, dispute resolution or benefit settlement. Block those actions until contracts, authorization and handlers exist. Authentication integration is separate. No Admin Portal is planned.
