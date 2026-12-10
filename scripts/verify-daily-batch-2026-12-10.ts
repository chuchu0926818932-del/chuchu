import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { FileBlob, SpreadsheetFile } from "@oai/artifact-tool";
import { dailyTopics20261210 } from "../app/daily-topics-2026-12-10";
import { assertMarkdownMatchesTopics, assertWorksheetMatchesTopics } from "./daily-batch-2026-11-08-validation";

const outputDir = "C:\\Users\\USER\\Desktop\\短影音企劃網站\\每日新增企劃";
const date = "2026-12-10";
const markdown = await readFile(`${outputDir}\\${date}_30-topics.md`, "utf8");
assertMarkdownMatchesTopics(markdown, dailyTopics20261210);

const workbook = await SpreadsheetFile.importXlsx(await FileBlob.load(`${outputDir}\\${date}_30-topics.xlsx`));
assert.equal(workbook.worksheets.items.length, 1);
const sheet = workbook.worksheets.items[0];
const used = sheet.getUsedRange(true)?.values ?? [];
assert.equal(sheet.name, "每日新增_2026-12-10");
assert.equal(used.length, 33);
assert.equal(used[3]?.[0], "D20261210-01");
assert.equal(used[32]?.[0], "D20261210-30");
assertWorksheetMatchesTopics(used, dailyTopics20261210);
const errors = await workbook.inspect({ kind: "match", searchTerm: "#REF!|#DIV/0!|#VALUE!|#NAME\\?|#N/A|#NUM!|#NULL!|#SPILL!|#CALC!", options: { useRegex: true, maxResults: 50 }, summary: "final formula error scan" });
assert.equal(errors.ndjson.includes("Cell search matched 0 entries."), true);
console.log(JSON.stringify({ markdownPlans: 30, worksheet: sheet.name, usedRange: "A1:X33", firstId: used[3]?.[0], lastId: used[32]?.[0], formulaErrors: 0 }));
