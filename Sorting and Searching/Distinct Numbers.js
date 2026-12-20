const fs = require("fs");
const input = fs.readFileSync(0, "utf8").trim().split(/\s+/);

const n = Number(input[0]);
const values = new Set(input.slice(1, n + 1));

console.log(values.size);
