import assert from "node:assert/strict";
import test from "node:test";
import { topics } from "../app/topics";

const normalize = (value: string) => value.toLocaleLowerCase("zh-Hant").replace(/[^\p{L}\p{N}]/gu, "");

test("2026-12-20 registers a complete, safe and unique daily batch", () => {
  const batch = topics.filter((topic) => topic.id.startsWith("D20261220-"));
  assert.equal(batch.length, 30); assert.equal(topics.length, 3080);
  for (const category of ["女性成長", "金錢價值觀", "親子關係"]) assert.equal(batch.filter((topic) => topic.category === category).length, 10);
  for (const field of ["title", "hook", "scene", "explain", "singleCta"] as const) {
    const values = batch.map((topic) => normalize(topic[field]));
    assert.equal(new Set(values).size, 30, `${field} must be unique within the batch`);
    const prior = new Set(topics.filter((topic) => !topic.id.startsWith("D20261220-")).map((topic) => normalize(topic[field])));
    assert.equal(values.some((value) => prior.has(value)), false, `${field} must be new`);
  }
  for (const topic of batch) for (const field of ["title", "hook", "scene", "empathy", "explain", "action", "reframe", "singleCta", "contentType", "risk", "check", "storyline", "storyElements", "threeLayer"] as const) assert.ok(topic[field].trim());
  assert.ok(batch.filter((topic) => topic.category === "女性成長").every((topic) => /(職場|工作|職涯|專業|升遷|談薪|團隊|協作|領導|客戶|創業|會議|轉職|接案|主管|職務|專案|績效|提案|交接)/u.test(`${topic.title}${topic.hook}${topic.explain}${topic.action}`)));
  assert.ok(batch.filter((topic) => topic.category === "金錢價值觀").every((topic) => !/(投資|股票|基金|借貸|信貸|金融商品|保證獲利)/u.test(`${topic.title}${topic.hook}${topic.explain}${topic.action}`)));
  assert.ok(batch.filter((topic) => topic.category === "親子關係").every((topic) => !/(問題孩子|難搞|不聽話|保證.*改變|一定會.*改)/u.test(`${topic.title}${topic.hook}${topic.explain}${topic.action}${topic.reframe}`)));
});
