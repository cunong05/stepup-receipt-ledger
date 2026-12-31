// Demo data: 10 sample receipts in USD, labelled as demo data in the UI.
const DEMO_RECEIPTS = [
  { title: "Rice bowl and tea", date: "2026-12-31", id: "R01", kind: "sales", shop: "Mama Rosa Diner", printedTotal: 1.20, items: [
    { name: "Rice bowl", qty: 2, price: 0.50, confidence: 0.98 },
    { name: "Tea", qty: 1, price: 0.30, confidence: 0.97 } ] },
  { title: "Fried rice and iced tea", date: "2026-12-31", id: "R02", kind: "sales", shop: "Mama Rosa Diner", printedTotal: 2.50, items: [
    { name: "Fried rice", qty: 1, price: 1.50, confidence: 0.96 },
    { name: "Iced tea", qty: 2, price: 0.50, confidence: 0.95 } ] },
  { title: "Rice and cooking oil", date: "2026-12-31", id: "R03", kind: "cost", shop: "Morning Market", printedTotal: 8.70, items: [
    { name: "Rice 5kg", qty: 1, price: 6.50, confidence: 0.99 },
    { name: "Cooking oil", qty: 1, price: 2.20, confidence: 0.62 } ] },
  { title: "Noodles and egg", date: "2026-12-31", id: "R04", kind: "sales", shop: "Mama Rosa Diner", printedTotal: 1.80, items: [
    { name: "Noodles", qty: 1, price: 1.20, confidence: 0.94 },
    { name: "Egg", qty: 1, price: 0.40, confidence: 0.93 },
    { name: "Tea", qty: 1, price: 0.30, confidence: 0.58 } ] },
  { title: "Sugar and coffee", date: "2026-12-31", id: "R05", kind: "cost", shop: "Grocery Store", printedTotal: 4.50, items: [
    { name: "Sugar 1kg", qty: 2, price: 1.70, confidence: 0.97 },
    { name: "Coffee sachet", qty: 10, price: 0.15, confidence: 0.91 } ] },
  { title: "Chicken rice", date: "2026-12-31", id: "R06", kind: "sales", shop: "Mama Rosa Diner", printedTotal: 3.20, items: [
    { name: "Chicken rice", qty: 2, price: 1.60, confidence: 0.98 } ] },
  { title: "Snack pack", date: "2026-12-31", id: "R07", kind: "sales", shop: "Mama Rosa Diner", printedTotal: 0.90, items: [
    { name: "Snack", qty: 3, price: 0.30, confidence: 0.89 } ] },
  { title: "Chili and garlic", date: "2026-12-31", id: "R08", kind: "cost", shop: "Morning Market", printedTotal: 3.00, items: [
    { name: "Chili", qty: 1, price: 2.80, confidence: 0.71 },
    { name: "Garlic", qty: 1, price: 1.20, confidence: 0.95 } ] },
  { title: "Fried chicken meal", date: "2026-12-31", id: "R09", kind: "sales", shop: "Mama Rosa Diner", printedTotal: 4.10, items: [
    { name: "Fried chicken", qty: 1, price: 2.00, confidence: 0.96 },
    { name: "Rice", qty: 2, price: 0.50, confidence: 0.97 },
    { name: "Orange juice", qty: 1, price: 0.80, confidence: 0.92 },
    { name: "Cracker", qty: 1, price: 0.30, confidence: 0.90 } ] },
  { title: "Meatball soup", date: "2026-12-31", id: "R10", kind: "sales", shop: "Mama Rosa Diner", printedTotal: 1.50, items: [
    { name: "Meatball soup", qty: 1, price: 1.50, confidence: 0.99 } ] },
];
if (typeof module !== "undefined") module.exports = { DEMO_RECEIPTS };
