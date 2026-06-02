# Medical RAG Portfolio Demo

Build a polished, low-cost portfolio demo for a medical knowledge chatbot.

## Product Boundaries

- Answer informational questions only from approved public medical documents.
- Show source citations with every grounded answer.
- Do not use patient records, PHI, or real personal data.
- Do not diagnose, prescribe, provide personalized treatment, or claim clinical reliability.
- Include an emergency notice directing users to local emergency services for urgent symptoms.

## Working Style

- Read `docs/DECISIONS.md` and `docs/BUILD_PLAN.md` before implementation.
- Keep the MVP small. Prefer Node.js and TypeScript unless a decision file says otherwise.
- Inspect only relevant files. Ignore generated folders such as `node_modules`, `.next`, and build output.
- Make scoped changes and test incrementally after each feature.
- Ask before adding a large dependency, paid service, or feature outside the agreed MVP.
- Keep responses concise: summary, changed files, verification, blocker or next step.

## Compact Instructions

When compacting, preserve accepted product decisions, code changes, environment variables, failing tests, and the next task. Drop verbose command output and superseded discussion.
