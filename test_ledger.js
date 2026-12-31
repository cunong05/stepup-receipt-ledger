const assert = require("assert");
const { checkReceipt, summarize, toCSV } = require("./ledger.js");
const { DEMO_RECEIPTS } = require("./data.js");

let passed = 0;
function t(name, fn) { fn(); passed++; console.log("ok -", name); }

t("discrepancy detected: Rice bowl 2x$0.50 + Tea $0.30 vs printed $1.20", () => {
  const c = checkReceipt(DEMO_RECEIPTS[0]);
  assert.strictEqual(c.computedTotal, 1.3);
  assert.strictEqual(c.discrepancy, true);
  assert.strictEqual(c.difference, 0.1);
});
t("matching total has no discrepancy", () => {
  const c = checkReceipt(DEMO_RECEIPTS[1]);
  assert.strictEqual(c.computedTotal, 2.5);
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
  assert.strictEqual(s.sales, 15.4);
  assert.strictEqual(s.cost, 17.6);
  assert.strictEqual(s.profit, -2.2);
});
t("csv has header plus one row per line", () => {
  const csv = toCSV(DEMO_RECEIPTS);
  assert.ok(csv.includes("# Receipt summary"));
  assert.ok(csv.includes("# Item details"));
  assert.ok(csv.includes("# Daily summary"));
  assert.ok(csv.includes("receipt,date,kind,item,qty,price_usd,line_total_usd,printed_total_usd,discrepancy,status"));
});
t("csv marks needs_review rows", () => {
  assert.ok(toCSV(DEMO_RECEIPTS).includes("needs_review"));
});
console.log(`\n${passed} tests passed`);
