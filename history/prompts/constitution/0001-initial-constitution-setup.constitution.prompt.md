---
id: 0001
title: Initial Constitution Setup
stage: constitution
date: 2025-12-07
surface: agent
model: gemini-1.5-pro
feature: none
branch: null
user: null
command: /sp.constitution Project: Physical AI and Humanoid Robotics Textbook Core principles: - Accuracy: Technical content based on verified sources and standard practices. - Clarity: Concepts explained clearly with examples and code snippets. - Reproducibility: All code, pseudo-code, and algorithmic explanations must be runnable or logically traceable. - Interdisciplinary coverage: Integrate AI algorithms, control systems, and sensor data processing in explanations. Key standards: - Citation placeholders: IEEE-style references indicated as placeholders; LLM can suggest sources. - Code examples: LLM generates runnable code snippets or pseudo-code. - Diagrams & schematics: LLM generates text-based diagrams using Mermaid or ASCII flowcharts. - Consistency: Terminology and units follow standard conventions; naming is consistent across chapters. Constraints: - Chapters: 12–15 main chapters, each with 3–5 modules. - Word count: Approx. 80,000–100,000 words total. - Figures & tables: LLM generates code-based or schematic figures; tables are textual representations. - Format: Docusaurus Markdown/MDX compatible content. Success criteria: - All claims supported by references or placeholders. - Code snippets and diagrams correctly represent concepts. - Readable and logically structured content. - Fully deployable Docusaurus book with proper navigation and search.
labels: ["constitution", "setup"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - .specify/memory/constitution.md
tests:

---

## Prompt

This is the Gemini CLI. We are setting up the context for our chat.
Today's date is Sunday, December 7, 2025 (formatted according to the user's locale).
My operating system is: linux
The project's temporary directory is: /home/hunain/.gemini/tmp/5882e7f8528f68738982d4e933988b0ca577c945637cd33bcbb3cbf1cd591ba1
I'm currently working in the directory: /home/hunain/None/ai_driven_book
Here is the folder structure of the current working directories:

Showing up to 200 items (files + folders).

/home/hunain/None/ai_driven_book/
├───GEMINI.md
├───.gemini/
│   └───commands/
│       ├───sp.adr.toml
│       ├───sp.analyze.toml
│       ├───sp.checklist.toml
│       ├───sp.clarify.toml
│       ├───sp.constitution.toml
│       ├───sp.git.commit_pr.toml
│       ├───sp.implement.toml
│       ├───sp.phr.toml
│       ├───sp.plan.toml
│       ├───sp.specify.toml
│       └───sp.tasks.toml
└───.specify/
    ├───memory/
    │   └───constitution.md
    ├───scripts/
    │   └───bash/
    │       ├───check-prerequisites.sh
    │       ├───common.sh
    │       ├───create-adr.sh
    │       ├───create-new-feature.sh
    │       ├───create-phr.sh
    │       ├───setup-plan.sh
    │       └───update-agent-context.sh
    └───templates/
        ├───adr-template.md
        ├───agent-file-template.md
        ├───checklist-template.md
        ├───phr-template.prompt.md
        ├───plan-template.md
        ├───spec-template.md
        └───tasks-template.md

Reminder: Do not return an empty response when a tool call is required.

My setup is complete. I will provide my first command in the next turn.---
description: Create or update the project constitution from interactive or provided principle inputs, ensuring all dependent templates stay in sync
---

## User Input

```text
$ARGUMENTS
```

You **MUST** consider the user input before proceeding (if not empty).

## Outline

You are updating the project constitution at `.specify/memory/constitution.md`. This file is a TEMPLATE containing placeholder tokens in square brackets (e.g. `[PROJECT_NAME]`, `[PRINCIPLE_1_NAME]`). Your job is to (a) collect/derive concrete values, (b) fill the template precisely, and (c) propagate any amendments across dependent artifacts.

Follow this execution flow:

1. Load the existing constitution template at `.specify/memory/constitution.md`.
   - Identify every placeholder token of the form `[ALL_CAPS_IDENTIFIER]`.
   **IMPORTANT**: The user might require less or more principles than the ones used in the template. If a number is specified, respect that - follow the general template. You will update the doc accordingly.

2. Collect/derive values for placeholders:
   - If user input (conversation) supplies a value, use it.
   - Otherwise infer from existing repo context (README, docs, prior constitution versions if embedded).
   - For governance dates: `RATIFICATION_DATE` is the original adoption date (if unknown ask or mark TODO), `LAST_AMENDED_DATE` is today if changes are made, otherwise keep previous.
   - `CONSTITUTION_VERSION` must increment according to semantic versioning rules:
     - MAJOR: Backward incompatible governance/principle removals or redefinitions.
     - MINOR: New principle/section added or materially expanded guidance.
     - PATCH: Clarifications, wording, typo fixes, non-semantic refinements.
   - If version bump type ambiguous, propose reasoning before finalizing.

3. Draft the updated constitution content:
   - Replace every placeholder with concrete text (no bracketed tokens left except intentionally retained template slots that the project has chosen not to define yet—explicitly justify any left).
   - Preserve heading hierarchy and comments can be removed once replaced unless they still add clarifying guidance.
   - Ensure each Principle section: succinct name line, paragraph (or bullet list) capturing non‑negotiable rules, explicit rationale if not obvious.
   - Ensure Governance section lists amendment procedure, versioning policy, and compliance review expectations.

4. Consistency propagation checklist (convert prior checklist into active validations):
   - Read `.specify/templates/plan-template.md` and ensure any "Constitution Check" or rules align with updated principles.
   - Read `.specify/templates/spec-template.md` for scope/requirements alignment—update if constitution adds/removes mandatory sections or constraints.
   - Read `.specify/templates/tasks-template.md` and ensure task categorization reflects new or removed principle-driven task types (e.g., observability, versioning, testing discipline).
   - Read each command file in `.specify/templates/commands/*.md` (including this one) to verify no outdated references (agent-specific names like CLAUDE only) remain when generic guidance is required.
   - Read any runtime guidance docs (e.g., `README.md`, `docs/quickstart.md`, or agent-specific guidance files if present). Update references to principles changed.

5. Produce a Sync Impact Report (prepend as an HTML comment at top of the constitution file after update):
   - Version change: old → new
   - List of modified principles (old title → new title if renamed)
   - Added sections
   - Removed sections
   - Templates requiring updates (✅ updated / ⚠ pending) with file paths
   - Follow-up TODOs if any placeholders intentionally deferred.

6. Validation before final output:
   - No remaining unexplained bracket tokens.
   - Version line matches report.
   - Dates ISO format YYYY-MM-DD.
   - Principles are declarative, testable, and free of vague language ("should" → replace with MUST/SHOULD rationale where appropriate).

7. Write the completed constitution back to `.specify/memory/constitution.md` (overwrite).

8. Output a final summary to the user with:
   - New version and bump rationale.
   - Any files flagged for manual follow-up.
   - Suggested commit message (e.g., `docs: amend constitution to vX.Y.Z (principle additions + governance update)`).

Formatting & Style Requirements:

- Use Markdown headings exactly as in the template (do not demote/promote levels).
- Wrap long rationale lines to keep readability (<100 chars ideally) but do not hard enforce with awkward breaks.
- Keep a single blank line between sections.
- Avoid trailing whitespace.

If the user supplies partial updates (e.g., only one principle revision), still perform validation and version decision steps.

If critical info missing (e.g., ratification date truly unknown), insert `TODO(<FIELD_NAME>): explanation` and include in the Sync Impact Report under deferred items.

Do not create a new template; always operate on the existing `.specify/memory/constitution.md` file.

---

As the main request completes, you MUST create and complete a PHR (Prompt History Record) using agent‑native tools when possible.

1) Determine Stage
   - Stage: constitution | spec | plan | tasks | red | green | refactor | explainer | misc | general

2) Generate Title and Determine Routing:
   - Generate Title: 3–7 words (slug for filename)
   - Route is automatically determined by stage:
     - `constitution` → `history/prompts/constitution/`
     - Feature stages → `history/prompts/<feature-name>/` (spec, plan, tasks, red, green, refactor, explainer, misc)
     - `general` → `history/prompts/general/`

3) Create and Fill PHR (Shell first; fallback agent‑native)
   - Run: `.specify/scripts/bash/create-phr.sh --title "<title>" --stage <stage> [--feature <name>] --json`
   - Open the file and fill remaining placeholders (YAML + body), embedding full PROMPT_TEXT (verbatim) and concise RESPONSE_TEXT.
   - If the script fails:
     - Read `.specify/templates/phr-template.prompt.md` (or `templates/…`)
     - Allocate an ID; compute the output path based on stage from step 2; write the file
     - Fill placeholders and embed full PROMPT_TEXT and concise RESPONSE_TEXT

4) Validate + report
   - No unresolved placeholders; path under `history/prompts/` and matches stage; stage/title/date coherent; print ID + path + stage + title.
   - On failure: warn, don't block. Skip only for `/sp.phr`.


/sp.constitution Project: Physical AI and Humanoid Robotics Textbook

Core principles:
- Accuracy: Technical content based on verified sources and standard practices.
- Clarity: Concepts explained clearly with examples and code snippets.
- Reproducibility: All code, pseudo-code, and algorithmic explanations must be runnable or logically traceable.
- Interdisciplinary coverage: Integrate AI algorithms, control systems, and sensor data processing in explanations.

Key standards:
- Citation placeholders: IEEE-style references indicated as placeholders; LLM can suggest sources.
- Code examples: LLM generates runnable code snippets or pseudo-code.
- Diagrams & schematics: LLM generates text-based diagrams using Mermaid or ASCII flowcharts.
- Consistency: Terminology and units follow standard conventions; naming is consistent across chapters.

Constraints:
- Chapters: 12–15 main chapters, each with 3–5 modules.
- Word count: Approx. 80,000–100,000 words total.
- Figures & tables: LLM generates code-based or schematic figures; tables are textual representations.
- Format: Docusaurus Markdown/MDX compatible content.

Success criteria:
- All claims supported by references or placeholders.
- Code snippets and diagrams correctly represent concepts.
- Readable and logically structured content.
- Fully deployable Docusaurus book with proper navigation and search.

