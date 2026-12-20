"use strict";

const fs = require("fs");

function solve() {
  const s = fs.readFileSync(0, "utf8").trim();
  const n = s.length;
  if (n === 0) return;

  const cnt = new Int32Array(26);
  let maxCnt = 0;

  for (let i = 0; i < n; i++) {
    const c = s.charCodeAt(i) - 65;
    const v = ++cnt[c];
    if (v > maxCnt) maxCnt = v;
  }

  if (maxCnt > (n + 1) >> 1) {
    process.stdout.write("-1\n");
    return;
  }

  const ans = new Array(n);
  let prev = -1;

  for (let i = 0; i < n; i++) {
    const rem = n - i - 1;
    const maxAllowed = (rem + 1) >> 1;
    let chosen = -1;

    for (let c = 0; c < 26; c++) {
      if (cnt[c] === 0 || c === prev) continue;

      cnt[c]--;
      let ok = true;
      for (let k = 0; k < 26; k++) {
        if (cnt[k] > maxAllowed) {
          ok = false;
          break;
        }
      }

      if (ok) {
        chosen = c;
        break;
      }
      cnt[c]++;
    }

    if (chosen === -1) {
      process.stdout.write("-1\n");
      return;
    }

    ans[i] = String.fromCharCode(65 + chosen);
    prev = chosen;
  }

  process.stdout.write(ans.join("") + "\n");
}

solve();
