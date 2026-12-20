"use strict";

const fs = require("fs");

function solve() {
  const tokens = fs.readFileSync(0, "utf8").trim().split(/\s+/);
  if (tokens.length < 2) return;

  const n = parseInt(tokens[0], 10);
  const m = parseInt(tokens[1], 10);
  const grid = tokens.slice(2, 2 + n);

  const out = new Array(n);

  for (let i = 0; i < n; i++) {
    const row = grid[i];
    let line = "";
    for (let j = 0; j < m; j++) {
      const oldCh = row[j];
      if (((i + j) & 1) === 0) {
        line += oldCh === "A" ? "B" : "A";
      } else {
        line += oldCh === "C" ? "D" : "C";
      }
    }
    out[i] = line;
  }

  process.stdout.write(out.join("\n") + "\n");
}

solve();
