"use strict";

const fs = require("fs");

function solve() {
  const tokens = fs.readFileSync(0, "utf8").trim().split(/\s+/);
  if (tokens.length < 1) return;

  const q = parseInt(tokens[0], 10);
  const out = new Array(q);

  for (let i = 0; i < q; i++) {
    let k = BigInt(tokens[i + 1]);
    let d = 1n;
    let count = 9n;
    let start = 1n;

    while (k > d * count) {
      k -= d * count;
      d += 1n;
      count *= 10n;
      start *= 10n;
    }

    const num = start + (k - 1n) / d;
    const digitIdx = Number((k - 1n) % d);
    out[i] = num.toString()[digitIdx];
  }

  process.stdout.write(out.join("\n") + "\n");
}

solve();
