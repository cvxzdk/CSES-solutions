"use strict";

const fs = require("fs");

function solve() {
  const n = parseInt(fs.readFileSync(0, "utf8").trim(), 10);
  const lines = new Array(n);

  for (let i = 0; i < n; i++) {
    const row = new Array(n);
    for (let j = 0; j < n; j++) {
      row[j] = i ^ j;
    }
    lines[i] = row.join(" ");
  }

  process.stdout.write(lines.join("\n") + "\n");
}

solve();
