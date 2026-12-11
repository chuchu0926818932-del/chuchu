# 2026-12-11 Daily Short-video Batch Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add one independently auditable 30-topic daily batch and its matching Markdown/XLSX exports.

**Architecture:** A dated TypeScript module supplies the canonical 30 records; `app/topics.ts` registers it in the active library. A dated artifact creator writes Markdown and a single-table workbook from the same objects, while tests and the desktop scan protect fields from prior library and Desktop collisions.

**Tech Stack:** TypeScript, Node test runner, `@oai/artifact-tool`, pnpm.

**Spec:** Automation 10 request dated 2026-12-11.

## Global Constraints

- Exactly 10 records each for 女性成長 (career/business only), 金錢價值觀 (no financial-product, investment, or lending advice), and 親子關係 (no labels or promised behavior change).
- Populate every Topic, story, and three-layer field; apply the Keep-style sequence and one distinct CTA per record.
- Do not alter retired, foundational, or existing daily content; use all library/Desktop Markdown/XLSX content only as strict deduplication input.
- Rotate all eight formulas three or four times, create a dated Markdown and one-sheet XLSX export, and retain user-owned untracked files.

## Review Focus

- New titles, hooks, scenes, core viewpoints, and CTA keywords must not collide after punctuation normalization.
- Career topics must remain occupational rather than relationship, appearance, or generic self-growth content.
- Export fields must exactly match the source module and remain in source order.
- The Desktop scan must exclude only the batch’s own two generated artifacts.
- The workbook must have one frozen/filterable 24-column table with no formula-error strings.

### Task 1: Add dated content contract

**Files:**
- Create: `tests/daily-topics-2026-12-11.test.ts`
- Create: `app/daily-topics-2026-12-11.ts`
- Modify: `app/topics.ts`
- Modify: `scripts/check-topic-library.ts`
- Modify: `scripts/check-desktop-topic-dedupe.ts`

- [ ] Write a failing test for 30 complete, safe, normalized-unique records with 10 records per category and 3–4 uses of every formula.
- [ ] Run the dated test and confirm it fails because `D20261211-` is unregistered.
- [ ] Create the canonical dated records; register the module and advance newest-batch/library guards to 2,810 records.
- [ ] Run the dated test and shared topic-library/Desktop-dedupe checks.

### Task 2: Publish exact artifacts

**Files:**
- Create: `scripts/create-daily-batch-2026-12-11.ts`
- Create: `scripts/verify-daily-batch-2026-12-11.ts`
- Create: `tests/daily-batch-export-2026-12-11.test.ts`
- Modify: `package.json`

- [ ] Write a failing artifact test for the dated Markdown/XLSX pair and exact source parity.
- [ ] Run it and confirm it fails because the two files do not exist.
- [ ] Create the dated Markdown/XLSX writer, run it, and verify its saved workbook and Markdown.
- [ ] Register the dated tests and run lint plus the complete test suite.

### Task 3: Deliver

**Files:**
- Modify: tracked files from Tasks 1–2 only

- [ ] Inspect the saved workbook’s used range, IDs, freeze/filter configuration, and formula error scan.
- [ ] Commit only the 12/11 source, checks, tests, and plan; push `main`; attempt production deployment.
