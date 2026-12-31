# Receipt to Ledger

Demo video: [YouTube link coming before the deadline]

Live demo: https://cunong05.github.io/stepup-receipt-ledger/

## The problem

Small warung and shop owners in Indonesia end the day with a pile of paper receipts. Copying each line into a notebook or spreadsheet takes an hour, and one wrong total quietly eats the day's profit. Owners do not need accounting software. They need the pile turned into a short list they can trust, with the doubtful lines pointed out.

## What it does

1. The owner photographs a receipt.
2. Step 5 reads every line: item, quantity, price, and a confidence score per line.
3. The app adds the lines up and compares the sum with the printed total. A mismatch is flagged as a discrepancy with both numbers shown.
4. Lines the model is unsure about are marked Needs check, so the owner looks at the crop and fixes qty or price.
5. The owner taps Looks right to approve, sees a daily summary of sales, costs, checked lines and discrepancies, and exports the ledger as CSV.

## How Step 5 powers the core

Step 5 is the runtime engine, not a decoration. Without it there is no product: it does the receipt reading (vision) and returns structured JSON with per-line confidence, which drives both the discrepancy check and the Needs check flags. The backend call lives in `server-example.py`:

- Base URL: `https://api.stepfun.ai/v1`
- Model: `step-5`
- The receipt photo is sent as an image input with a JSON-only extraction prompt.
- The API key is read from the `STEPFUN_API_KEY` environment variable and never committed.

The public demo page uses 10 labelled sample receipts so anyone can try the approve, fix and export flow without a key. The reading step itself runs on Step 5 as shown in the backend example.

## Evidence: real Step 5 call

Verified live against the StepFun API with model `step-5`:

- Input receipt lines: Rice 2 x 5000 written as 9000, Tea 1 x 3000, printed total 12000.
- Step 5 returned: `{"discrepancy":"yes","correct_total":13000}`.
- Usage: 182 total tokens, about 2.7 seconds.

The model caught that the lines add up to 13000, not the printed 12000. That is exactly the mistake this product exists to catch.

## Run it

Demo page: open `index.html`, or visit the live demo above.

Tests:

```bash
node test_ledger.js
```

Backend example (needs your own StepFun key):

```bash
export STEPFUN_API_KEY=your_key_here
python3 server-example.py receipt.jpg
```

## Files

- `index.html` demo UI, mobile first, English.
- `ledger.js` discrepancy, summary and CSV logic, shared by page and tests.
- `data.js` the 10 labelled demo receipts.
- `server-example.py` Step 5 API call and check.
- `test_ledger.js` logic tests.

## Limitations

- The public page shows demo data. Live photo reading needs the backend with a StepFun key, so it is not exposed in the browser.
- Handwriting and very faded thermal prints lower confidence. Those lines land in Needs check instead of being silently guessed.
- Currency is Indonesian rupiah in the demo. The logic is currency neutral.
- No account system yet. The ledger lives in the session and leaves as CSV.
