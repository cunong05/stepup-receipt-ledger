// Demo data: 10 sample receipts, labelled as demo data in the UI.
const DEMO_RECEIPTS = [
  { id: "R01", kind: "sales", shop: "Warung Bu Sari", printedTotal: 12000, items: [
    { name: "Rice", qty: 2, price: 5000, confidence: 0.98 },
    { name: "Tea", qty: 1, price: 3000, confidence: 0.97 } ] },
  { id: "R02", kind: "sales", shop: "Warung Bu Sari", printedTotal: 25000, items: [
    { name: "Fried rice", qty: 1, price: 15000, confidence: 0.96 },
    { name: "Iced tea", qty: 2, price: 5000, confidence: 0.95 } ] },
  { id: "R03", kind: "cost", shop: "Pasar Pagi", printedTotal: 87000, items: [
    { name: "Rice 5kg", qty: 1, price: 65000, confidence: 0.99 },
    { name: "Cooking oil", qty: 1, price: 22000, confidence: 0.62 } ] },
  { id: "R04", kind: "sales", shop: "Warung Bu Sari", printedTotal: 18000, items: [
    { name: "Noodles", qty: 1, price: 12000, confidence: 0.94 },
    { name: "Egg", qty: 1, price: 4000, confidence: 0.93 },
    { name: "Tea", qty: 1, price: 3000, confidence: 0.58 } ] },
  { id: "R05", kind: "cost", shop: "Toko Sembako", printedTotal: 45000, items: [
    { name: "Sugar 1kg", qty: 2, price: 17000, confidence: 0.97 },
    { name: "Coffee sachet", qty: 10, price: 1500, confidence: 0.91 } ] },
  { id: "R06", kind: "sales", shop: "Warung Bu Sari", printedTotal: 32000, items: [
    { name: "Chicken rice", qty: 2, price: 16000, confidence: 0.98 } ] },
  { id: "R07", kind: "sales", shop: "Warung Bu Sari", printedTotal: 9000, items: [
    { name: "Snack", qty: 3, price: 3000, confidence: 0.89 } ] },
  { id: "R08", kind: "cost", shop: "Pasar Pagi", printedTotal: 30000, items: [
    { name: "Chili", qty: 1, price: 28000, confidence: 0.71 },
    { name: "Garlic", qty: 1, price: 12000, confidence: 0.95 } ] },
  { id: "R09", kind: "sales", shop: "Warung Bu Sari", printedTotal: 41000, items: [
    { name: "Fried chicken", qty: 1, price: 20000, confidence: 0.96 },
    { name: "Rice", qty: 2, price: 5000, confidence: 0.97 },
    { name: "Orange juice", qty: 1, price: 8000, confidence: 0.92 },
    { name: "Cracker", qty: 1, price: 3000, confidence: 0.9 } ] },
  { id: "R10", kind: "sales", shop: "Warung Bu Sari", printedTotal: 15000, items: [
    { name: "Meatball soup", qty: 1, price: 15000, confidence: 0.99 } ] },
];
if (typeof module !== "undefined") module.exports = { DEMO_RECEIPTS };
