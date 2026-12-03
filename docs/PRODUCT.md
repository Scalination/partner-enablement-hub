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

## V0.3 — action-based enablement and internal KPI view
User feedback: every program milestone needs a call to action that must be completed before a partner can check it off. Add workflow.js, six action configurations, validated submissions, graded text-based knowledge check, simulated internal approval/revision, explicit check-off, and dependencies for PoC build, technical validation and commercial offer. Completion and approval are separate from check-off. Removing a prerequisite check removes dependent check-offs. The example validation threshold is 34 of 40 grounded answers. The internal view calculates readiness, action acceptance, pending reviews, blocked actions and revision counts from the same browser-local state. It includes a review queue and stage progress, scoped to a single fictional partner. No actual calendar meeting, video tracking, identity verification, evidence upload, real authentication or network submission. Commercial and customer metrics remain planned, not fabricated. The V0.3 state key is separate from legacy free checkmarks; one fictional questionnaire is seeded as checked (1/6 = 17%). No paid services. Model and mocked-document integration checks passed; browser visual/mobile/accessibility verification remains pending.

## V0.4 — OpenAI-focused portfolio concept
Official public sources: https://openai.com/index/introducing-openai-partner-network/ ; https://openai.com/careers/partner-programs:-services-lead-us-remote/ ; https://academy.openai.com/pages/courses . Select, Advanced and Elite are publicly documented tier names. All thresholds, assignments, approval rules, contacts, opportunities, customer outcomes and competency design are independent fictional proposals. Official external resource links in program.js; no Academy completion integration or official credential. Modules: learning/competency review, solution playbooks, tier review, field referral, co-sell acceptance and agreement, deployment review, program designer and assigned actions, internal KPI rollup. Each workflow operates on browser-local fictional state. No live authentication, multi-partner backend, API usage, external submission or actual deployment. Existing readiness workflow retained; reset clears both local models. Elite criteria not invented. Commercial values are seeded sample opportunity amounts; adoption is simulated self-reported data.

## V0.4.1 — visual identity
OpenAI-inspired monochrome typography and surfaces, independent PH initials as the portal mark, descriptive OpenAI ecosystem reference, persistent unaffiliated portfolio disclosure. Reviewed public guidelines at https://openai.com/brand/. No official OpenAI logos or proprietary font assets included; no partnership or endorsement implied. Presentation-only change; existing modules, storage keys and workflow rules remain unchanged. Responsive and focus styling defined; actual browser visual review remains pending.
