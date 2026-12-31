// Receipt to ledger core logic. Shared by the demo page and the tests.
const round2 = (n) => Math.round(n * 100) / 100;
function lineTotal(item) { return round2(item.qty * item.price); }

function checkReceipt(receipt) {
  const computed = round2(receipt.items.reduce((s, i) => s + lineTotal(i), 0));
  const rows = receipt.items.map((i) => ({
    ...i,
    lineTotal: lineTotal(i),
    status: i.confidence < 0.8 ? "needs_review" : "checked",
  }));
  const discrepancy = Math.round(computed*100) !== Math.round(receipt.printedTotal*100);
  return {
    rows,
    computedTotal: computed,
    printedTotal: receipt.printedTotal,
    discrepancy,
    difference: round2(computed - receipt.printedTotal),
    needsReview: rows.filter((r) => r.status === "needs_review").length,
  };
}

function summarize(receipts) {
  let sales = 0, cost = 0, checked = 0, discrepancy = 0, needsReview = 0;
  for (const r of receipts) {
    const c = checkReceipt(r);
    if (r.kind === "cost") cost += c.computedTotal; else sales += c.computedTotal;
    checked += c.rows.filter((x) => x.status === "checked").length;
    needsReview += c.needsReview;
    if (c.discrepancy) discrepancy += 1;
  }
  return { sales: round2(sales), cost: round2(cost), checked, discrepancy, needsReview, profit: round2(sales - cost) };
}

const csvCell=(v)=>`"${String(v).replace(/"/g,'""')}"`;
function toCSV(receipts) {
  const lines = ["# Receipt summary", "receipt,date,kind,type,shop,printed_total_usd,computed_total_usd,discrepancy,needs_review"];
  for (const r of receipts) { const c = checkReceipt(r); lines.push([r.id, r.date || "", r.kind, r.kind === "cost" ? "purchase" : "sales", csvCell(r.shop), c.printedTotal.toFixed(2), c.computedTotal.toFixed(2), c.discrepancy, c.needsReview].join(",")); }
  lines.push("", "# Item details", "receipt,date,kind,item,qty,price_usd,line_total_usd,printed_total_usd,discrepancy,status");
  for (const r of receipts) { const c=checkReceipt(r); for (const row of c.rows) lines.push([r.id, r.date || "", r.kind, csvCell(row.name), row.qty, row.price.toFixed(2), row.lineTotal.toFixed(2), c.printedTotal.toFixed(2), c.discrepancy, row.status].join(",")); }
  const s = summarize(receipts);
  lines.push("", "# Daily summary", "sales_usd,costs_usd,gross_profit_usd,receipts,discrepancy,needs_review", [s.sales.toFixed(2), s.cost.toFixed(2), s.profit.toFixed(2), receipts.length, s.discrepancy, s.needsReview].join(","));
  return lines.join("\n");
}

if (typeof module !== "undefined") module.exports = { lineTotal, checkReceipt, summarize, toCSV };
