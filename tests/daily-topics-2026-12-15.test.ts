import assert from "node:assert/strict";
import test from "node:test";
import { topics } from "../app/topics";
const normalize = (v: string) => v.toLocaleLowerCase("zh-Hant").replace(/[^\p{L}\p{N}]/gu, "");
test("2026-12-15 registers a complete, safe and unique daily batch", () => {
  const batch = topics.filter((t) => t.id.startsWith("D20261215-"));
  assert.equal(batch.length, 30); assert.equal(topics.length, 2960);
  for (const category of ["女性成長", "金錢價值觀", "親子關係"]) assert.equal(batch.filter((t) => t.category === category).length, 10);
  assert.equal(new Set(batch.map((t) => t.formula)).size, 8);
  for (const field of ["title", "hook", "scene", "explain", "singleCta"] as const) {
    const values = batch.map((t) => normalize(t[field])); assert.equal(new Set(values).size, 30, `unique ${field}`);
    const earlier = new Set(topics.filter((t) => !t.id.startsWith("D20261215-")).map((t) => normalize(t[field]))); assert.equal(values.some((value) => earlier.has(value)), false, `new ${field}`);
  }
  for (const t of batch) { for (const field of ["title", "hook", "scene", "empathy", "explain", "action", "reframe", "singleCta", "contentType", "risk", "check", "storyline", "storyElements", "threeLayer"] as const) assert.ok(t[field].trim()); assert.equal(t.cta, t.singleCta); }
  const women = batch.filter((t) => t.category === "女性成長").map((t) => `${t.title}${t.hook}${t.explain}${t.action}`); assert.ok(women.every((v) => /(職場|工作|職涯|專業|升遷|談薪|團隊|協作|領導|客戶|創業|會議|轉職|接案|主管|職務|專案)/u.test(v) && !/(感情|外貌|瘦|交往|戀愛)/u.test(v)));
  const money = batch.filter((t) => t.category === "金錢價值觀").map((t) => `${t.title}${t.hook}${t.explain}${t.action}`); assert.ok(money.every((v) => !/(投資|股票|基金|借貸|信貸|金融商品|保證獲利)/u.test(v)));
  const parent = batch.filter((t) => t.category === "親子關係").map((t) => `${t.title}${t.hook}${t.explain}${t.action}${t.reframe}`); assert.ok(parent.every((v) => !/(問題孩子|難搞|不聽話|保證.*改變|一定會.*改)/u.test(v)));
});
