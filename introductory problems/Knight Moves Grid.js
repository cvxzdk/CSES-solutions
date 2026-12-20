"use strict";

const fs = require("fs");

function solve() {
  const n = parseInt(fs.readFileSync(0, "utf8").trim(), 10);
  const total = n * n;

  const dist = new Int32Array(total);
  dist.fill(-1);

  const queue = new Int32Array(total);
  let head = 0;
  let tail = 0;

  dist[0] = 0;
  queue[tail++] = 0;

  const dr = [-2, -2, -1, -1, 1, 1, 2, 2];
  const dc = [-1, 1, -2, 2, -2, 2, -1, 1];

  while (head < tail) {
    const curr = queue[head++];
    const r = (curr / n) | 0;
    const c = curr - r * n;
    const nextDist = dist[curr] + 1;

    for (let k = 0; k < 8; k++) {
      const nr = r + dr[k];
      const nc = c + dc[k];
      if (nr >= 0 && nr < n && nc >= 0 && nc < n) {
        const nxt = nr * n + nc;
        if (dist[nxt] === -1) {
          dist[nxt] = nextDist;
          queue[tail++] = nxt;
        }
      }
    }
  }

  const out = [];
  for (let r = 0; r < n; r++) {
    const start = r * n;
    const row = new Array(n);
    for (let c = 0; c < n; c++) {
      row[c] = dist[start + c];
    }
    out.push(row.join(" "));
    if (out.length === 250) {
      process.stdout.write(out.join("\n") + "\n");
      out.length = 0;
    }
  }
  if (out.length > 0) {
    process.stdout.write(out.join("\n") + "\n");
  }
}

solve();
