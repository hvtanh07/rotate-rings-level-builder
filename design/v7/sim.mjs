// Layout overlap of two levels: the most rings of A that land on a ring of B (same kind and size) after a shift
// (and a left-right flip), over the ring count of the bigger level. 1 = same layout.
const rings = l => l.rings.filter(r => r.shape.type <= 1).map(r => ({t: r.shape.type, r: r.shape.radius, x: r.position.x, y: r.position.y}));
function match(A, B, dx, dy, mx) {
  let m = 0; const used = new Set();
  for (const a of A) for (let j = 0; j < B.length; j++) { if (used.has(j)) continue; const b = B[j];
    if (a.t === b.t && Math.abs(a.r - b.r) < .06 && Math.hypot(mx * a.x + dx - b.x, a.y + dy - b.y) < .35) { m++; used.add(j); break; } }
  return m;
}
export function overlap(l1, l2) {
  const A = rings(l1), B = rings(l2); if (!A.length || !B.length) return 0; let best = 0;
  for (const mx of [1, -1]) for (const a of A) for (const b of B) { if (a.t !== b.t || Math.abs(a.r - b.r) > .06) continue;
    const m = match(A, B, b.x - mx * a.x, b.y - a.y, mx); if (m > best) best = m; }
  return best / Math.max(A.length, B.length);
}
if (import.meta.url === `file://${process.argv[1]}`) {
  const fs = await import('fs'); const L = JSON.parse(fs.readFileSync(process.argv[2] || 'src/data/levels.json')).levels, out = [];
  for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) { const s = overlap(L[i], L[j]); if (s >= .3) out.push([i + 1, j + 1, s.toFixed(2)]); }
  out.sort((a, b) => b[2] - a[2]); console.log(out.map(o => o.join(' ')).join('\n') || 'no pair >= 0.30');
}
