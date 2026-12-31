// Receipt to ledger core logic. Shared by the demo page and the tests.
function lineTotal(item) { return item.qty * item.price; }

function checkReceipt(receipt) {
  const computed = receipt.items.reduce((s, i) => s + lineTotal(i), 0);
  const rows = receipt.items.map((i) => ({
    ...i,
    lineTotal: lineTotal(i),
    status: i.confidence < 0.8 ? "needs_review" : "checked",
  }));
  const discrepancy = computed !== receipt.printedTotal;
  return {
    rows,
    computedTotal: computed,
    printedTotal: receipt.printedTotal,
    discrepancy,
    difference: computed - receipt.printedTotal,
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
  return { sales, cost, checked, discrepancy, needsReview, profit: sales - cost };
}

function toCSV(receipts) {
  const lines = ["receipt,item,qty,price,line_total,status"];
  for (const r of receipts) {
    for (const row of checkReceipt(r).rows) {
      lines.push([r.id, row.name, row.qty, row.price, row.lineTotal, row.status].join(","));
    }
  }
  return lines.join("\n");
}

if (typeof module !== "undefined") module.exports = { lineTotal, checkReceipt, summarize, toCSV };
