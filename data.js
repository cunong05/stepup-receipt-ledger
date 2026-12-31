// Demo data: 10 sample receipts in USD, labelled as demo data in the UI.
const DEMO_RECEIPTS = [
  { id: "R01", kind: "sales", shop: "Mama Rosa Diner", printedTotal: 12.00, items: [
    { name: "Rice bowl", qty: 2, price: 5.00, confidence: 0.98 },
    { name: "Tea", qty: 1, price: 3.00, confidence: 0.97 } ] },
  { id: "R02", kind: "sales", shop: "Mama Rosa Diner", printedTotal: 25.00, items: [
    { name: "Fried rice", qty: 1, price: 15.00, confidence: 0.96 },
    { name: "Iced tea", qty: 2, price: 5.00, confidence: 0.95 } ] },
  { id: "R03", kind: "cost", shop: "Morning Market", printedTotal: 87.00, items: [
    { name: "Rice 5kg", qty: 1, price: 65.00, confidence: 0.99 },
    { name: "Cooking oil", qty: 1, price: 22.00, confidence: 0.62 } ] },
  { id: "R04", kind: "sales", shop: "Mama Rosa Diner", printedTotal: 18.00, items: [
    { name: "Noodles", qty: 1, price: 12.00, confidence: 0.94 },
    { name: "Egg", qty: 1, price: 4.00, confidence: 0.93 },
    { name: "Tea", qty: 1, price: 3.00, confidence: 0.58 } ] },
  { id: "R05", kind: "cost", shop: "Grocery Store", printedTotal: 45.00, items: [
    { name: "Sugar 1kg", qty: 2, price: 17.00, confidence: 0.97 },
    { name: "Coffee sachet", qty: 10, price: 1.50, confidence: 0.91 } ] },
  { id: "R06", kind: "sales", shop: "Mama Rosa Diner", printedTotal: 32.00, items: [
    { name: "Chicken rice", qty: 2, price: 16.00, confidence: 0.98 } ] },
  { id: "R07", kind: "sales", shop: "Mama Rosa Diner", printedTotal: 9.00, items: [
    { name: "Snack", qty: 3, price: 3.00, confidence: 0.89 } ] },
  { id: "R08", kind: "cost", shop: "Morning Market", printedTotal: 30.00, items: [
    { name: "Chili", qty: 1, price: 28.00, confidence: 0.71 },
    { name: "Garlic", qty: 1, price: 12.00, confidence: 0.95 } ] },
  { id: "R09", kind: "sales", shop: "Mama Rosa Diner", printedTotal: 41.00, items: [
    { name: "Fried chicken", qty: 1, price: 20.00, confidence: 0.96 },
    { name: "Rice", qty: 2, price: 5.00, confidence: 0.97 },
    { name: "Orange juice", qty: 1, price: 8.00, confidence: 0.92 },
    { name: "Cracker", qty: 1, price: 3.00, confidence: 0.90 } ] },
  { id: "R10", kind: "sales", shop: "Mama Rosa Diner", printedTotal: 15.00, items: [
    { name: "Meatball soup", qty: 1, price: 15.00, confidence: 0.99 } ] },
];
if (typeof module !== "undefined") module.exports = { DEMO_RECEIPTS };
