"use strict";

const fs = require("fs");

function solve() {
  const data = fs.readFileSync(0, "utf8");
  const len = data.length;
  let pos = 0;

  function nextInt() {
    while (pos < len && data.charCodeAt(pos) <= 32) pos++;
    let res = 0;
    while (pos < len) {
      const c = data.charCodeAt(pos);
      if (c <= 32) break;
      res = res * 10 + (c - 48);
      pos++;
    }
    return res;
  }

  const t = nextInt();
  const out = [];
  const p1 = new Array(200005);
  const p2 = new Array(200005);

  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const a = nextInt();
    const b = nextInt();

    if (a + b > n || (a === 0) !== (b === 0)) {
      out.push("NO");
      continue;
    }

    const ties = n - a - b;
    let idx = 0;

    for (let i = 1; i <= ties; i++) {
      p1[idx] = i;
      p2[idx] = i;
      idx++;
    }

    const p1Base = n - a;
    const p2WinBase = n - a - b;
    for (let i = 1; i <= a; i++) {
      p1[idx] = p1Base + i;
      p2[idx] = p2WinBase + i;
      idx++;
    }

    const p2Base = n - b;
    for (let i = 1; i <= b; i++) {
      p1[idx] = p2WinBase + i;
      p2[idx] = p2Base + i;
      idx++;
    }

    out.push("YES");
    out.push(p1.slice(0, n).join(" "));
    out.push(p2.slice(0, n).join(" "));

    if (out.length >= 30000) {
      process.stdout.write(out.join("\n") + "\n");
      out.length = 0;
    }
  }

  if (out.length > 0) {
    process.stdout.write(out.join("\n") + "\n");
  }
}

solve();
