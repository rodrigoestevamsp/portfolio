// Finds a blank white phone screen in a photo and prints its 4 corners in perspective.
// Fits a line to each screen edge (ignoring the rounded corners) and intersects them.
// Usage: bun motion/desk/corners.mjs <photo.png> [seedX seedY]   (seed = a point inside the screen)
const [file, sx, sy] = process.argv.slice(2)
const m = Bun.spawnSync(['ffmpeg', '-i', file]).stderr.toString().match(/ (\d{3,5})x(\d{3,5})/)
const W = +m[1], H = +m[2]
const raw = Bun.spawnSync(['ffmpeg', '-loglevel', 'error', '-i', file, '-f', 'rawvideo', '-pix_fmt', 'gray', '-'], { maxBuffer: 1e9 }).stdout
const T = 200, seen = new Uint8Array(W * H), st = [(+(sy ?? H / 2) | 0) * W + (+(sx ?? W / 2) | 0)]
seen[st[0]] = 1
const L = new Int32Array(H).fill(1e6), R = new Int32Array(H).fill(-1), Tp = new Int32Array(W).fill(1e6), B = new Int32Array(W).fill(-1)
while (st.length) {
  const p = st.pop(), x = p % W, y = (p / W) | 0
  if (x < L[y]) L[y] = x; if (x > R[y]) R[y] = x; if (y < Tp[x]) Tp[x] = y; if (y > B[x]) B[x] = y
  for (const q of [x && p - 1, x < W - 1 && p + 1, y && p - W, y < H - 1 && p + W]) if (q && !seen[q] && raw[q] > T) { seen[q] = 1; st.push(q) }
}
// least squares v = a*u + b, dropping outliers once
const fit = pts => { const f = P => { let n = P.length, u = 0, v = 0, uu = 0, uv = 0; for (const [a, b] of P) { u += a; v += b; uu += a * a; uv += a * b } const k = (n * uv - u * v) / (n * uu - u * u); return [k, (v - k * u) / n] }
  const l = f(pts); return f(pts.filter(([u, v]) => Math.abs(l[0] * u + l[1] - v) < 4)) }
const ys = [...L.keys()].filter(y => R[y] >= 0), y0 = ys[0], y1 = ys.at(-1), h = y1 - y0
const rows = ys.filter(y => y > y0 + h * .3 && y < y1 - h * .3)
const l = fit(rows.map(y => [y, L[y]])), r = fit(rows.map(y => [y, R[y] + 1]))
const span = (y, a, b) => { const x0 = l[0] * y + l[1], x1 = r[0] * y + r[1]; const o = []; for (let x = x0 + (x1 - x0) * a | 0; x < x0 + (x1 - x0) * b; x++) o.push(x); return o }
const t = fit(span(y0 + h * .04, .3, .7).map(x => [x, Tp[x]])), b = fit(span(y1 - h * .04, .3, .7).map(x => [x, B[x] + 1]))
const hit = (v, u) => { const y = (u[0] * v[1] + u[1]) / (1 - u[0] * v[0]); return [v[0] * y + v[1], y].map(n => +n.toFixed(1)) }
const c = [hit(l, t), hit(r, t), hit(r, b), hit(l, b)]
// true aspect of the rectangle, assuming square pixels and a centred lens
const P = c.map(([x, y]) => [x - W / 2, y - H / 2, 1]), X = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], D = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const [tl, tr, br, bl] = P, k2 = D(X(tl, br), bl) / D(X(tr, br), bl), k3 = D(X(tl, br), tr) / D(X(bl, br), tr)
const n2 = tr.map((v, i) => k2 * v - tl[i]), n3 = bl.map((v, i) => k3 * v - tl[i]), f2 = -(n2[0] * n3[0] + n2[1] * n3[1]) / (n2[2] * n3[2])
const len = n => Math.sqrt((n[0] ** 2 + n[1] ** 2) / f2 + n[2] ** 2)
console.log(JSON.stringify({ W, H, corners: c, focal: Math.round(Math.sqrt(f2)), aspect: +(len(n2) / len(n3)).toFixed(4) }))
