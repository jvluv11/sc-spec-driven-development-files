---
name: feature-spec
description: This skill should be used when starting the next roadmap feature, writing a feature spec, working on the next roadmap feature, or when the user says "feature spec", "feature-spec", "next phase", "start the next feature", or invokes /feature-spec.
---

# Feature Spec

Start the next AgentClinic feature by selecting the next roadmap phase, creating a branch, interviewing the user, and writing a dated spec directory. Do not implement the feature while writing the spec.

## Project root

Resolve the AgentClinic project root as the directory that contains `specs/roadmap.md`. If the session starts at the parent repository and that file is under `my-agentclinic`, work from `my-agentclinic`. Read and write `specs/...` relative to that project root. Do not create a second `specs/` directory at the workspace root.

## Workflow

### 1. Find the next phase

Read `specs/roadmap.md`, `specs/mission.md`, `specs/tech-stack.md`, and the existing feature specs under `specs/`.

The next phase is the first phase that still has any unchecked `[ ]` item. Record its number and name. Derive a kebab-case feature name from that phase name: lowercase the name, replace spaces and punctuation with hyphens, and collapse repeated hyphens.

If every phase is complete, stop and report that the roadmap has no remaining feature phase.

### 2. Create the branch

Create and switch to a feature branch before the interview, and before writing spec files:

```bash
git checkout -b phase-N-<kebab-name>
```

Use the phase number and kebab-case name from the roadmap phase. Create the branch from the current branch.

If that branch already exists, switch to it only when it is the branch for this feature work. If the existing branch is unrelated, stop and ask before continuing.

### 3. Interview the user before writing to disk

Ask about the feature spec before writing any spec files.

Use the AskUserQuestion tool, grouped on these 3, before writing to disk. Ask exactly 3 questions in one call. Give each question phase-specific wording, concrete options grounded in the roadmap phase, mission, tech stack, and existing specs, and an Other path for a custom answer.

| Header | Question focus |
|---|---|
| **Scope** | What the feature collects, exposes, or does, including fields, behavior, and data shape |
| **Decisions** | Key implementation choices, including storage, visibility, validation, and UX pattern |
| **Context** | Tone, constraints, or anything that shapes the spec, including copy style, stack limits, and open questions |

Always ask all three questions. Use guidance that is already settled to shape the options, and keep the question.

Do not write spec files until the user has answered all three questions. Do not invent answers.

If AskUserQuestion is unavailable, use the environment's equivalent question tool and keep the same three grouped questions. If no question tool is available, ask the same three grouped questions in chat and wait for the answers.

### 4. Draft from the answers

Use the interview answers together with `specs/mission.md`, `specs/tech-stack.md`, and the existing feature specs when drafting.

### 5. Create the spec directory

Create `specs/YYYY-MM-DD-<feature-name>/` using today's date and the kebab-case feature name.

If that directory already exists, do not overwrite it. Reuse it only when it is this feature's unfinished spec. Otherwise ask before writing.

#### `plan.md`

Write the task list as a series of numbered task groups. Use `## 1. Group title` headings with numbered sub-tasks. Groups should be independently implementable, for example data, components, page and route, navigation, and tests.

#### `requirements.md`

Record:

- **Scope:** what is and is not included; include a field or data table when the feature has records
- **Decisions:** choices made and why, drawn from the user's answers
- **Context:** tone rules, stack pointers, and existing patterns to follow

#### `validation.md`

Record how to know the implementation succeeded and can be merged:

- Automated checks: `npm run typecheck`, `npm run build`, and `npm test` pass, plus the specific assertions the feature requires
- Manual checks: walkthrough, behavior, and edge cases
- Tone check when the feature has user-facing copy
- Definition of done and merge criteria

## Constraints

- Respect the existing tech stack in `specs/tech-stack.md`. Do not add dependencies without user approval.
- Follow conventions already established in the codebase and existing feature specs.
- Keep the feature scope focused on the selected roadmap phase and independently shippable.
- Leave implementation for a later request. After the spec files exist, summarize the directory and wait.
