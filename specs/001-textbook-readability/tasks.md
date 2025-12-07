# Tasks: 001-textbook-readability

**Input**: Design documents from `/specs/001-textbook-readability/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: The examples below include test tasks. Tests are OPTIONAL - only include them if explicitly requested in the feature specification.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Single project**: `src/`, `tests/` at repository root
- **Web app**: `backend/src/`, `frontend/src/`
- **Mobile**: `api/src/`, `ios/src/` or `android/src/`
- Paths shown below assume single project - adjust based on plan.md structure

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [x] T001 Create Docusaurus project structure in physical_ai/
- [x] T002 Configure Docusaurus in physical_ai/docusaurus.config.js
- [x] T003 Set up basic content structure (docs/chapterXX, src/components, src/pages)

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T004 Implement custom CSS for Docusaurus theming in physical_ai/src/css/custom.css
- [x] T005 Configure Docusaurus sidebar navigation in physical_ai/sidebars.js

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Understand Core Concepts (Priority: P1) 🎯 MVP

**Goal**: Readers can easily grasp fundamental Physical AI and Humanoid Robotics concepts from clear, simple explanations.

**Independent Test**: A reader can explain fundamental concepts (e.g., inverse kinematics, reinforcement learning in robotics, sensor fusion, basic control loops) in their own words after reading relevant sections.

### Implementation for User Story 1

- [x] T006 [US1] Develop initial content for chapter 1 (e.g., "What is Physical AI?") in physical_ai/docs/chapter01-introduction/what-is-physical-ai.mdx
- [x] T007 [US1] Develop initial content for chapter 2 (e.g., "Sensors and Perception") in physical_ai/docs/chapter02-robot-components/sensors-and-perception.mdx
- [x] T008 [US1] Ensure simple language and clear explanations in physical_ai/docs/chapter01-introduction/what-is-physical-ai.mdx
- [x] T009 [US1] Add placeholder references in physical_ai/docs/chapter01-introduction/what-is-physical-ai.mdx

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently

---

## Phase 4: User Story 2 - Visualize Workflows and Architectures (Priority: P1)

**Goal**: Readers can visually comprehend complex workflows and robot architectures through text-based diagrams.

**Independent Test**: A reader can trace a robot's perception-action loop or an AI decision-making process by following a diagram in a chapter.

### Implementation for User Story 2

- [x] T010 [US2] Integrate Mermaid.js for text-based diagrams in physical_ai/docusaurus.config.js (or relevant component)
- [x] T011 [US2] Draft initial text-based diagrams for Chapter 1 concepts in physical_ai/docs/chapter01-introduction/what-is-physical-ai.mdx

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently

---

## Phase 5: User Story 3 - Navigate and Access Content (Priority: P2)

**Goal**: Readers can easily find topics, browse chapters, and export content to PDF/HTML.

**Independent Test**: A user can find information on "robot locomotion" using the search function and then export the relevant chapter to PDF.

### Implementation for User Story 3

- [ ] T012 [US3] Implement search functionality for Docusaurus in physical_ai/docusaurus.config.js
- [ ] T013 [US3] Configure PDF export functionality (using a Docusaurus plugin or external tool)
- [ ] T014 [US3] Configure HTML export functionality (built-in Docusaurus or external tool)
- [ ] T015 [US3] Refine sidebar navigation and table of contents for clarity in physical_ai/sidebars.js

**Checkpoint**: All user stories should now be independently functional

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [ ] T016 Documentation updates in specs/001-textbook-readability/
- [ ] T017 Code cleanup and refactoring in physical_ai/
- [ ] T018 Performance optimization across all stories in physical_ai/
- [ ] T019 Additional unit tests (if requested) in physical_ai/tests/
- [ ] T020 Security hardening
- [ ] T021 Run quickstart.md validation

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
  - User stories can then proceed in parallel (if staffed)
  - Or sequentially in priority order (P1 → P2 → P3)
- **Polish (Final Phase)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 2 (P1)**: Can start after Foundational (Phase 2) - May integrate with US1 but should be independently testable
- **User Story 3 (P2)**: Can start after Foundational (Phase 2) - May integrate with US1/US2 but should be independently testable

### Within Each User Story

- Tests (if included) MUST be written and FAIL before implementation
- Models before services
- Services before endpoints
- Core implementation before integration
- Story complete before moving to next priority

### Parallel Opportunities

- All Setup tasks marked [P] can run in parallel
- All Foundational tasks marked [P] can run in parallel (within Phase 2)
- Once Foundational phase completes, all user stories can start in parallel (if team capacity allows)
- All tests for a user story marked [P] can run in parallel
- Models within a story marked [P] can run in parallel
- Different user stories can be worked on in parallel by different team members

---

## Parallel Example: User Story 1

```bash
# Launch all tests for User Story 1 together (if tests requested):
# (No specific test tasks were requested in spec.md, so omitting explicit test tasks)

# Launch all content creation for User Story 1 together:
Task: "Develop initial content for chapter 1 (e.g., 'What is Physical AI?') in physical_ai/docs/chapter01-introduction/what-is-physical-ai.mdx"
Task: "Develop initial content for chapter 2 (e.g., 'Sensors and Perception') in physical_ai/docs/chapter02-robot-components/sensors-and-perception.mdx"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: Test User Story 1 independently
5. Deploy/demo if ready

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Test independently → Deploy/Demo (MVP!)
3. Add User Story 2 → Test independently → Deploy/Demo
4. Add User Story 3 → Test independently → Deploy/Demo
5. Each story adds value without breaking previous stories

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: User Story 1
   - Developer B: User Story 2
   - Developer C: User Story 3
3. Stories complete and integrate independently

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Verify tests fail before implementing
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence