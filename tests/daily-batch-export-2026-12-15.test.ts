import assert from "node:assert/strict";
import test from "node:test";
import { readFile, stat } from "node:fs/promises";
import { FileBlob, SpreadsheetFile } from "@oai/artifact-tool";
import { topics } from "../app/topics";
import { assertMarkdownMatchesTopics, assertWorksheetMatchesTopics } from "../scripts/daily-batch-2026-11-08-validation";
test("2026-12-15 publishes exact dated export artifacts", async () => { const batch = topics.filter((t) => t.id.startsWith("D20261215-")), dir = "C:\\Users\\USER\\Desktop\\短影音企劃網站\\每日新增企劃", md = `${dir}\\2026-12-15_30-topics.md`, xlsx = `${dir}\\2026-12-15_30-topics.xlsx`; assert.equal(batch.length, 30); assert.equal((await stat(md).catch(() => undefined))?.isFile(), true); assert.equal((await stat(xlsx).catch(() => undefined))?.isFile(), true); assertMarkdownMatchesTopics(await readFile(md, "utf8"), batch); const wb = await SpreadsheetFile.importXlsx(await FileBlob.load(xlsx)); assertWorksheetMatchesTopics(wb.worksheets.items[0].getUsedRange(true)?.values ?? [], batch); });
