import { mkdir, writeFile } from "node:fs/promises";
import { SpreadsheetFile, Workbook } from "@oai/artifact-tool";
import { dailyTopics20261207 } from "../app/daily-topics-2026-12-07";
import { worksheetRow } from "./daily-batch-2026-11-08-validation";

const outputDir = "C:\\Users\\USER\\Desktop\\短影音企劃網站\\每日新增企劃";
const date = "2026-12-07", sheetName = "每日新增_2026-12-07";
const headers = ["ID", "外層版型", "版型序", "版型次數", "類別", "標題", "Hook", "核心觀點", "結構", "視覺", "CTA", "單一 CTA", "風險", "檢核", "系列", "內容類型", "故事線", "故事元素", "三層", "場景", "共感", "白話拆解", "低門檻行動", "轉念"];
const markdown = ["# 2026-12-07 短影音企劃 30 條", "", "女性成長（職涯／事業）10 條・金錢價值觀 10 條・親子關係 10 條｜Google Keep 28 天影片聲音對齊", "", ...dailyTopics20261207.flatMap((t, i) => [`## ${i + 1}. ${t.title}`, "", `- 類別：${t.category}`, `- 外層版型：${t.formula}`, `- Hook：${t.hook}`, `- 場景：${t.scene}`, `- 共感：${t.empathy}`, `- 白話拆解：${t.explain}`, `- 低門檻行動：${t.action}`, `- 轉念：${t.reframe}`, `- CTA：留言「${t.singleCta}」`, `- 內容類型：${t.contentType}`, `- 風險提醒：${t.risk}`, `- 檢核：${t.check}`, `- 故事線：${t.storyline}`, `- 故事元素：${t.storyElements}`, `- 三層結構：${t.threeLayer}`, ""])].join("\n");

await mkdir(outputDir, { recursive: true });
await writeFile(`${outputDir}\\${date}_30-topics.md`, markdown, "utf8");
const workbook = Workbook.create(), sheet = workbook.worksheets.add(sheetName);
sheet.showGridLines = false;
sheet.getRange("A1:X1").merge(); sheet.getRange("A1").values = [["2026-12-07 短影音企劃 30 條"]]; sheet.getRange("A2").values = [["女性成長（職涯／事業）10 條・金錢價值觀 10 條・親子關係 10 條｜Google Keep 28 天影片聲音對齊"]]; sheet.getRange("A3:X3").values = [headers]; sheet.getRange("A4:X33").values = dailyTopics20261207.map(worksheetRow);
sheet.getRange("A1:X33").format.font = { name: "Helvetica Neue", size: 10, color: "#1F2937" }; sheet.getRange("A1").format = { font: { name: "Helvetica Neue", size: 14, bold: true, color: "#233B50" }, verticalAlignment: "center" }; sheet.getRange("A2").format = { font: { name: "Helvetica Neue", size: 10, italic: true, color: "#4B5563" }, verticalAlignment: "center" }; sheet.getRange("A3:X3").format = { fill: "#233B50", font: { name: "Helvetica Neue", size: 10, bold: true, color: "#FFFFFF" }, horizontalAlignment: "center", verticalAlignment: "center", wrapText: true, borders: { preset: "all", style: "thin", color: "#FFFFFF" } }; sheet.getRange("A4:X33").format = { verticalAlignment: "top", wrapText: true }; sheet.getRange("A3:X33").format.borders = { preset: "outside", style: "thin", color: "#D1D5DB" }; sheet.getRange("A4:X33").format.rowHeight = 170; sheet.getRange("A1").format.rowHeight = 28; sheet.getRange("A2").format.rowHeight = 21; sheet.getRange("A3").format.rowHeight = 34;
[14, 16, 9, 10, 13, 28, 36, 38, 28, 30, 13, 13, 9, 28, 24, 16, 42, 38, 38, 34, 38, 38, 42, 38].forEach((width, index) => sheet.getRangeByIndexes(0, index, 33, 1).format.columnWidth = width); sheet.getRange("C4:D33").format.horizontalAlignment = "center"; sheet.getRange("K4:N33").format.horizontalAlignment = "center";
const table = sheet.tables.add("A3:X33", true, "DailyTopics20261207"); table.style = "TableStyleMedium2"; table.showBandedColumns = false; table.showFilterButton = true; sheet.freezePanes.freezeRows(3); sheet.freezePanes.freezeColumns(1); workbook.recalculate();
const preview = await workbook.render({ sheetName, range: "A1:X8", scale: 1.2, format: "png" }); const previewDir = "C:\\Users\\USER\\Documents\\自動化\\.codex_tmp"; await mkdir(previewDir, { recursive: true }); await writeFile(`${previewDir}\\automation10-2026-12-07-preview.png`, new Uint8Array(await preview.arrayBuffer()));
const output = await SpreadsheetFile.exportXlsx(workbook); await output.save(`${outputDir}\\${date}_30-topics.xlsx`);
