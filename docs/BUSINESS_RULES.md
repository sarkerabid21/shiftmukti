# Business rules

These are requirements for future services and database enforcement. Phase 1 implements types, selected input checks, access helpers and deterministic examples. It does not run a scheduling engine or determine legal entitlements.

## Leave, workload and staffing

1. Derive the employee and organization from a verified session. Validate the requested interval in the organization timezone. Store instants with offsets. Measure elapsed minutes, reject reversed or empty intervals and prevent duplicate requests from counting twice.
2. For the demo, intersect each affected individual assignment with the leave interval. Sum the lost assignment minutes. Other employees already scheduled on the same duty do not erase this workload. Independently check minimum qualified staffing for every affected period, including duties from which employees move.
3. Count the union of accepted, reserved intervals per original assignment, clipped to the affected window. Never count overlap twice or count a proposal, decline or counter as confirmed. Uncovered minutes equal required minus confirmed. For positive required work, percentage equals 100 × confirmed / required. Show zero required work as no coverage needed and skip matching. Agree the numeric zero-denominator representation before publishing analytics.
4. The demo permits a minimum 30-minute leave and coverage durations in positive multiples of 30 minutes. A 60-minute slot is valid. Do not round away uncovered minutes. Escalate intervals that cannot be represented safely.
5. Keep privateNote visible only to the requesting employee. Exclude it from manager and optimizer projections, event messages, history notes, errors and logs.

On 5 January 2027 in Asia/Dhaka, Abid requests 10:00–14:00. Rohan, Mahin and Nira each accept one hour. Faisal declines 12:00–13:00. The result is 180 of 240 minutes confirmed (75%) and one 60-minute gap. Only that hour enters recovery.

## Eligibility and working time

Check active employment, verified required skills, availability, overlapping work and reservations, rest, staffing, cross-department policy and consent before offering work. Recheck at acceptance and before applying changes. Include all affected employees and duties in chain changes. Cross-department eligibility never grants a manager wider reporting access.

The demo uses maxDailyWorkMinutes 480 and maxWeeklyWorkMinutes 2400 as hard company scheduling ceilings and minimumRestMinutes 660. These are fixture values only. Ordinary hours use separate optional normalDailyWorkMinutes and normalWeeklyWorkMinutes. The demo does not supply those thresholds. Never infer them from ceilings. Voluntary overtime enabled is permission to offer eligible work only. Obtain explicit consent and apply verified pay and working-time rules. Missing thresholds, applicable limits, rates and policy periods require policy review before overtime processing. Do not invent legal limits.

## Consent and recovery

Every new or changed commitment requires affirmative consent from each affected employee for the exact duty, time and terms. Availability alone is insufficient. Declines, including PREFER_NOT_TO_DISCLOSE, must never reduce pay, ranking, future offers or other opportunities. Expiry and silence supply no consent. A counteroffer is a proposal requiring validation and fresh agreement.

Preserve accepted reservations throughout recovery. Carry them forward once on version changes. Never silently replace, move or release accepted work to improve a score. Process only uncovered gaps in this order.

1. Try direct coverage, then split among eligible employees when isSplittable allows it.
2. Rematch remaining gaps up to the configured attempt count (demo 3). Exclude conflicting commitments.
3. Redistribute time with fresh consent for each change.
4. Try Skill Domino, a chain of skill-compatible changes. Validate the full chain and reject cycles or new gaps.
5. Reschedule only duties explicitly marked isReschedulable when timing, staffing and safety allow it.
6. Escalate remaining work to an authorized manager with a gap ticket recording uncovered intervals and attempted strategies.

## State transitions

These are intended service transitions. Type unions alone cannot enforce them. Reject invalid or terminal-state writes and record actor, time, previous state and new state.

| Record | Main path and exceptions |
|---|---|
| Leave | PENDING → MATCHING → AWAITING_RESPONSES → READY_FOR_APPROVAL → APPROVED or DECLINED. Gaps enter RECOVERY_REQUIRED, then return to AWAITING_RESPONSES or READY_FOR_APPROVAL, or escalate to UNRESOLVED. Retry resumes recovery. No-work cases can go straight to review. Protected decisions may proceed independently. Pre-decision cancellation is deferred. |
| Coverage plan | DRAFT → AWAITING_RESPONSES → PARTIALLY_CONFIRMED or FULLY_CONFIRMED. Recovery may repeat invitations or reach UNRESOLVED. Only validated operational sign-off permits APPROVED. Replaced revisions become SUPERSEDED. CANCELLED requires authorized cleanup. |
| Slot | PROPOSED → INVITED → ACCEPTED → APPROVED → COMPLETED. DECLINED leaves a gap. Cancellation requires explicit reconciliation of reservations. |
| Invitation | PENDING → ACCEPTED, DECLINED, COUNTERED, EXPIRED or CANCELLED. Issue a new invitation for changed terms. |
| Gap ticket | OPEN → UNDER_REVIEW → RESOLVED only when the operational issue is addressed. Retry alone does not close it. |
| Completion | PENDING → VERIFIED or DISPUTED. Hold disputed claims for authorized review. |
| Benefit | PENDING → EARNED after verification → PAID for money or REDEEMED for eligible credits. Cancel invalid pending records with an audit trail. |

## Leave decisions and operational approval

Protected leave must never be blocked solely by unavailable coverage. Determine entitlement through the applicable policy, separately from the roster decision. Keep unresolved operational work visible after leave approval. Do not infer protection from leave category alone. Protection classification and escalation ownership require confirmation before live use.

A manager may retry optimization, propose partial leave or an alternative time, or record a reasoned decision within policy. A false allowPartial or allowAlternativeTime forbids that proposal. True allows an offer only. Obtain explicit employee agreement to the specific change before modifying leave. Proposal acceptance is deferred.

APPROVE_WITH_GAP can record a permissible leave decision while the operational gap remains open. It cannot override safety, minimum staffing, legal requirements, consent, rest or hard limits. No automatic roster publication follows. Keep unsafe changes blocked and escalate. Operational approval requires fresh validation, current version, authorization and an atomic roster update. A fully confirmed plan alone grants no approval.

## Integrity and benefits

Managers may access only authorized reports in their organization. The current helper supports direct reports only. Every coverage mutation and related approval must compare the current plan ID and version within the write transaction. Check actual absence for plan-free decisions. Reject conflicting changes, retain reservations and reload current state. See [API contracts](API_CONTRACTS.md).

Verify actual worked minutes for the correct employee and slot before earning benefits. Offer regular duty, time credit, swap priority or overtime pay as applicable. Alternative benefits never waive applicable overtime pay. Record mandatory pay independently of preferences. Prevent duplicate awards through transactional uniqueness per verified work entitlement, including retries. Rates, rounding, settlement, disputes and corrections require explicit policy and database design.
