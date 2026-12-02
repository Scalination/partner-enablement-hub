# Product baseline — V0.1

## Audience and outcome
Primary: services partner practice leads. Secondary (future): vendor program administrators. The prototype connects learning and capability validation to commercial activation, delivery and customer value.

## Journey
Orient → Build → Validate → Activate → Deliver → Measure. Demonstration persona: fictional Summit Consulting. V0.1 focuses on the first three stages; commercial and outcome workflows remain planned.

## Architecture
Static HTML, CSS and classic JavaScript, runnable from disk or a static host. A single seeded state model drives readiness, actions and progress. Local storage saves only fictional progress; a reset restores defaults. No network requests, external dependencies, secrets, live AI or production authentication.

## Readiness model
Five equally weighted demonstration milestones. Completion percentage is completed milestones / 5 × 100. It is not an official certification or partner tier formula. Completing demo steps simulates progress, not validation of actual skills.

## Acceptance criteria
- Overview shows calculated readiness, milestone completion and next action.
- Enablement navigation exposes the same underlying checklist; changes reflect on both views.
- Advisor recommends the next incomplete milestone deterministically and is explicitly labeled simulated.
- State persists when browser storage is available; reset restores initial state.
- Other proposed sections are clearly marked as future work, not nonfunctional links.
- Responsive layout, keyboard-accessible controls and clear independent-concept disclaimer.
- No publication or live integration without approval.

## Future scope
Competency evidence review, role-based learning, solution accelerators, co-sell opportunity matching, delivery health and outcomes, vendor administration, portfolio tour. Program rules must be explicitly labeled proposals unless verified from public materials.

## V0.2 increment — 2026-12-02
- Dashboard: four summary metrics, calculated readiness ring, six-stage journey, priority actions and contextual advisor.
- Action details: suggested owners, effort, sample evidence and intended outcomes. No actual evidence upload or approval.
- State model extracted to model.js; existing V0.1 browser storage key retained.
- Deliver and Measure stages are visibly planned. Tier is an illustrative fixed Select example, not earned by completing demo tasks.
- QA: seven assertions executed against the fetched model and seven mocked-document interface smoke checks passed (initial overview, completion, persistence, navigation, planned stages, advisor, reset). Actual browser rendering, keyboard and responsive viewport QA remain pending. Node regression script included.
- No deployment or paid integration. Review branch only until accepted.

## V0.2.1 increment — 2026-12-02
User feedback: establish proof of concept during Orient; keep enablement team contacts visible. Add a sixth readiness milestone, poc_scope, with existing task IDs retained. Initial completion becomes 2/6 (33%); six equally weighted milestones, rounded to the nearest percent, supersede V0.1/V0.2 scoring. The existing lab, review and GTM tasks now carry the same PoC through Build, Validate and Activate. A fictional sample brief uses synthetic documents and an illustrative 85% grounded-answer target (34/40); no actual evaluation has occurred. The team directory is reachable from the header and navigation, with fictional roles and links to related milestones. No contact messages are sent. Existing local completion state is preserved. Seven model and seven mocked-document interface checks passed in this increment; real browser and mobile QA remain pending.
