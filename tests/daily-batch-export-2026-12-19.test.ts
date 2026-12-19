import assert from "node:assert/strict";
import test from "node:test";
import { readFile, stat } from "node:fs/promises";
import { FileBlob, SpreadsheetFile } from "@oai/artifact-tool";
import { topics } from "../app/topics";
import { assertMarkdownMatchesTopics, assertWorksheetMatchesTopics } from "../scripts/daily-batch-2026-11-08-validation";

test("2026-12-19 publishes exact dated export artifacts", async () => {
  const batch = topics.filter((topic) => topic.id.startsWith("D20261219-"));
  const dir = "C:\\Users\\USER\\Desktop\\短影音企劃網站\\每日新增企劃";
  const markdownPath = `${dir}\\2026-12-19_30-topics.md`;
  const workbookPath = `${dir}\\2026-12-19_30-topics.xlsx`;
  assert.equal(batch.length, 30);
  assert.equal((await stat(markdownPath).catch(() => undefined))?.isFile(), true);
  assert.equal((await stat(workbookPath).catch(() => undefined))?.isFile(), true);
  assertMarkdownMatchesTopics(await readFile(markdownPath, "utf8"), batch);
  const workbook = await SpreadsheetFile.importXlsx(await FileBlob.load(workbookPath));
  assertWorksheetMatchesTopics(workbook.worksheets.items[0].getUsedRange(true)?.values ?? [], batch);
});
