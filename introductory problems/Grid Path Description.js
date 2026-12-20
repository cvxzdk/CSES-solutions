"use strict";

const input = require("fs").readFileSync(0, "utf8").trim();

const N = 48;
const W = 9;
const START = 10;
const END = 64;

const U = -9;
const D = 9;
const L = -1;
const R = 1;

const p = new Int8Array(N);

for (let i = 0; i < N; i++) {
  const c = input.charCodeAt(i);
  p[i] = c === 85 ? U : c === 68 ? D : c === 76 ? L : c === 82 ? R : 0;
}

const vis = new Uint8Array(81);

for (let i = 0; i < W; i++) {
  vis[i] = 1;
  vis[72 + i] = 1;
  vis[i * W] = 1;
  vis[i * W + 8] = 1;
}

const dist = new Uint8Array(81);

for (let r = 1; r <= 7; r++) {
  for (let c = 1; c <= 7; c++) {
    dist[r * W + c] = Math.abs(7 - r) + Math.abs(1 - c);
  }
}

let ans = 0;

function dfs(pos, step) {
  if (step === 47) {
    const d = p[47];

    if (
      (pos === 55 && (d === 0 || d === D)) ||
      (pos === 65 && (d === 0 || d === L))
    )
      ans++;

    return;
  }

  if (dist[pos] > N - step) return;

  const u = pos - W;
  const d = pos + W;
  const l = pos - 1;
  const r = pos + 1;

  const vu = vis[u];
  const vd = vis[d];
  const vl = vis[l];
  const vr = vis[r];

  if ((vu && vd && !vl && !vr) || (vl && vr && !vu && !vd)) return;

  let forced = 0;

  if (!vu && vis[pos - 18] && vis[pos - 10] && vis[pos - 8]) forced = U;

  if (!vd && vis[pos + 18] && vis[pos + 8] && vis[pos + 10]) {
    if (forced) return;
    forced = D;
  }

  if (!vl && vis[pos - 2] && vis[pos - 10] && vis[pos + 8]) {
    if (forced) return;
    forced = L;
  }

  if (!vr && vis[pos + 2] && vis[pos - 8] && vis[pos + 10]) {
    if (forced) return;
    forced = R;
  }

  const want = p[step];

  if (forced) {
    if (want && want !== forced) return;

    const next = pos + forced;
    if (next === END) return;

    vis[next] = 1;
    dfs(next, step + 1);
    vis[next] = 0;

    return;
  }

  if (want) {
    const next = pos + want;

    if (!vis[next] && next !== END) {
      vis[next] = 1;
      dfs(next, step + 1);
      vis[next] = 0;
    }

    return;
  }

  if (!vu && u !== END) {
    vis[u] = 1;
    dfs(u, step + 1);
    vis[u] = 0;
  }

  if (!vd && d !== END) {
    vis[d] = 1;
    dfs(d, step + 1);
    vis[d] = 0;
  }

  if (!vl && l !== END) {
    vis[l] = 1;
    dfs(l, step + 1);
    vis[l] = 0;
  }

  if (!vr && r !== END) {
    vis[r] = 1;
    dfs(r, step + 1);
    vis[r] = 0;
  }
}

vis[START] = 1;
dfs(START, 0);

console.log(ans);
