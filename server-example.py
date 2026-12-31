"""Backend example: Step 5 reads a receipt photo and checks the total.

Step 5 is the core runtime feature. The photo goes to the StepFun API,
the model returns structured lines, and the app flags any discrepancy
between the printed total and the sum of the lines.

Set your own key in the environment. Never commit a real key.
    export STEPFUN_API_KEY=your_key_here
    python3 server-example.py receipt.jpg
"""
import base64
import json
import os
import sys
import urllib.request

API_BASE = "https://api.stepfun.ai/v1"
MODEL = "step-5"

PROMPT = (
    "Read this receipt. Return JSON only: "
    '{"items":[{"name":str,"qty":number,"price":number,"confidence":number}],'
    '"printed_total":number}. '
    "Confidence is 0 to 1 per line. Do not invent lines you cannot read."
)


def read_receipt(image_path: str) -> dict:
    with open(image_path, "rb") as f:
        b64 = base64.b64encode(f.read()).decode()
    body = {
        "model": MODEL,
        "messages": [{
            "role": "user",
            "content": [
                {"type": "text", "text": PROMPT},
                {"type": "image_url",
                 "image_url": {"url": f"data:image/jpeg;base64,{b64}"}},
            ],
        }],
        "response_format": {"type": "json_object"},
    }
    req = urllib.request.Request(
        f"{API_BASE}/chat/completions",
        data=json.dumps(body).encode(),
        headers={
            "Content-Type": "application/json",
            "Authorization": f"Bearer {os.environ['STEPFUN_API_KEY']}",
        },
    )
    with urllib.request.urlopen(req, timeout=60) as resp:
        data = json.loads(resp.read())
    return json.loads(data["choices"][0]["message"]["content"])


def check(receipt: dict) -> dict:
    computed = sum(i["qty"] * i["price"] for i in receipt["items"])
    return {
        "computed_total": computed,
        "printed_total": receipt["printed_total"],
        "discrepancy": computed != receipt["printed_total"],
        "needs_review": [i["name"] for i in receipt["items"]
                         if i.get("confidence", 1) < 0.8],
    }


if __name__ == "__main__":
    receipt = read_receipt(sys.argv[1])
    print(json.dumps({"receipt": receipt, "check": check(receipt)}, indent=2))
