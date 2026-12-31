const assert = require("assert");
const { checkReceipt, summarize, toCSV } = require("./ledger.js");
const { DEMO_RECEIPTS } = require("./data.js");

let passed = 0;
function t(name, fn) { fn(); passed++; console.log("ok -", name); }

t("discrepancy detected: Rice 2x5000 + Tea 3000 vs printed 12000", () => {
  const c = checkReceipt(DEMO_RECEIPTS[0]);
  assert.strictEqual(c.computedTotal, 13000);
  assert.strictEqual(c.discrepancy, true);
  assert.strictEqual(c.difference, 1000);
});
t("matching total has no discrepancy", () => {
  const c = checkReceipt(DEMO_RECEIPTS[1]);
  assert.strictEqual(c.computedTotal, 25000);
  assert.strictEqual(c.discrepancy, false);
});
t("low confidence line is needs_review", () => {
  const c = checkReceipt(DEMO_RECEIPTS[2]);
  assert.strictEqual(c.needsReview, 1);
  assert.strictEqual(c.rows[1].status, "needs_review");
});
t("all 10 demo scenarios present", () => {
  assert.strictEqual(DEMO_RECEIPTS.length, 10);
});
t("summary counts discrepancy receipts", () => {
  const s = summarize(DEMO_RECEIPTS);
  assert.strictEqual(s.discrepancy, 4);
  assert.strictEqual(s.needsReview, 3);
});
t("summary sales and cost split", () => {
  const s = summarize(DEMO_RECEIPTS);
  assert.strictEqual(s.sales, 154000);
  assert.strictEqual(s.cost, 176000);
  assert.strictEqual(s.profit, -22000);
});
t("csv has header plus one row per line", () => {
  const lines = toCSV(DEMO_RECEIPTS).split("\n");
  const totalRows = DEMO_RECEIPTS.reduce((n, r) => n + r.items.length, 0);
  assert.strictEqual(lines.length, totalRows + 1);
  assert.strictEqual(lines[0], "receipt,item,qty,price,line_total,status");
});
t("csv marks needs_review rows", () => {
  assert.ok(toCSV(DEMO_RECEIPTS).includes("needs_review"));
});
console.log(`\n${passed} tests passed`);
