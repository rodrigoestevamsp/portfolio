/*
 * Decathlon splash logo, rebuilt as vectors from the animated logo in the Figma file
 * ("Splash United", 45 frames at 25 fps). The tables below were measured on the original,
 * indexed by its frame number. Used by splash-split, splash-phone and splash-bg.
 */
const WORD = 'M56.898 23.8L70.142 23.8L70.142 19.544L61.938 19.544L61.938 15.974L69.204 15.974L69.204 12.012L61.938 12.012L61.938 8.442L70.142 8.442L70.142 4.2L56.898 4.2L56.898 23.8ZM86.578 15.358C84.66 18.41 82.798 19.684 80.404 19.684C77.296 19.684 75.49 17.5 75.49 13.706C75.49 10.108 77.156 8.316 79.718 8.316C81.412 8.316 82.812 9.072 83.246 11.592L88.286 11.592C87.74 6.79 84.674 3.808 79.774 3.808C74.09 3.808 70.352 7.826 70.352 13.986C70.352 20.188 74.09 24.192 80.236 24.192C84.254 24.192 86.984 22.512 88.79 20.244L95.664 20.244L95.664 23.8L100.676 23.8L100.676 4.2L93.564 4.2L86.578 15.358ZM95.664 16.31L91.226 16.31L95.664 9.1L95.664 16.31ZM46.146 4.2L38.782 4.2L38.782 23.8L46.146 23.8C51.984 23.8 55.75 19.95 55.75 14C55.75 8.05 51.984 4.2 46.146 4.2ZM46.076 19.544L43.822 19.544L43.822 8.442L46.076 8.442C48.988 8.442 50.626 10.5 50.626 14C50.626 17.486 48.988 19.544 46.076 19.544ZM158.524 3.808C152.602 3.808 148.626 7.826 148.626 14C148.626 20.174 152.602 24.192 158.524 24.192C164.46 24.192 168.422 20.174 168.422 14C168.422 7.826 164.46 3.808 158.524 3.808ZM158.524 19.684C155.612 19.684 153.778 17.738 153.778 14C153.778 10.262 155.612 8.316 158.524 8.316C161.45 8.316 163.27 10.262 163.27 14C163.27 17.738 161.45 19.684 158.524 19.684ZM101.936 8.442L106.878 8.442L106.878 23.8L111.918 23.8L111.918 8.442L116.86 8.442L116.86 4.2L101.936 4.2L101.936 8.442ZM181.288 4.2L181.288 14.994L174.792 4.2L169.57 4.2L169.57 23.8L174.442 23.8L174.442 12.558L181.204 23.8L186.16 23.8L186.16 4.2L181.288 4.2ZM141.486 4.2L136.446 4.2L136.446 23.8L149.088 23.8L149.088 19.558L141.486 19.558L141.486 4.2ZM129.95 11.676L123.16 11.676L123.16 4.2L118.12 4.2L118.12 23.8L123.16 23.8L123.16 15.904L129.95 15.904L129.95 23.8L134.99 23.8L134.99 4.2L129.95 4.2L129.95 11.676Z'
const V = {   // cubic segments, logo units (lockup 187.6 x 28, symbol 33.18 x 28)
  outer: [[24.291,21.748],[29.855,17.351,33.184,11.745,33.184,7.221],[33.184,2.459,29.475,0,24.558,0],[13.614,0,0,11.324,0,20.708],[0,25.555,3.723,28,8.64,28],[12.251,28,16.62,26.679,20.835,24.136]],
  inner: [[24.291,15.946],[27.48,12.757,29.349,9.301,29.349,6.547],[29.349,3.54,27.101,1.995,23.617,1.995],[15.159,1.995,2.388,11.857,2.388,19.444],[2.388,21.116,3.175,22.24,4.833,22.24]],
  peak:  [[4.833,22.24],[6.308,22.24,8.022,21.327,10.186,19.219],[14.429,15.089,19.711,7.334,20.835,5.409]],
  flat:  [[2.388,19.444],[2.388,23.1,4.7,25,8.9,25],[13.1,25,17.3,23.5,20.835,21.4]],   // lower ring before the peak rises
}
const clamp01 = v => Math.min(1, Math.max(0, v))
const mix = (a, b, k) => a + (b - a) * k
const bez = (p, c, t) => { const u = 1 - t, a = u*u*u, b = 3*u*u*t, d = 3*u*t*t, e = t*t*t; return [a*p[0]+b*c[0]+d*c[2]+e*c[4], a*p[1]+b*c[1]+d*c[3]+e*c[5]] }
const at = (path, x) => { const n = path.length - 1, i = Math.min(n - 1, Math.floor(x * n)), p = i ? path[i].slice(-2) : path[0]; return bez(p, path[i + 1], x * n - i) }
/* Smooth (monotone-ish) interpolation of a [frame, value] table */
function curve(k, f) {
  if (f <= k[0][0]) return k[0][1]
  if (f >= k.at(-1)[0]) return k.at(-1)[1]
  const i = k.findIndex(p => p[0] > f) - 1, [x0, y0] = k[i], [x1, y1] = k[i + 1], h = x1 - x0, d = (y1 - y0) / h
  const slope = j => { if (j <= 0 || j >= k.length - 1) return 0; const a = (k[j][1]-k[j-1][1])/(k[j][0]-k[j-1][0]), b = (k[j+1][1]-k[j][1])/(k[j+1][0]-k[j][0]); return a * b <= 0 ? 0 : 2 * a * b / (a + b) }
  const m0 = slope(i), m1 = slope(i + 1), t = (f - x0) / h, t2 = t * t, t3 = t2 * t
  return (2*t3-3*t2+1)*y0 + (t3-2*t2+t)*h*m0 + (-2*t3+3*t2)*y1 + (t3-t2)*h*m1
}
/* Position on the ring, 0 = right-hand cut, counter-clockwise; 0.96..1 is the gap under the peak */
const END = .96, KNOTS = [0, .165, .29, .655, .785, END]
const locate = u => { const i = Math.min(4, KNOTS.findIndex(k => k > u) - 1); return [i, (u - KNOTS[i]) / (KNOTS[i + 1] - KNOTS[i])] }
const outerAt = u => { if (u >= END) { const k = (u - END) / (1 - END); return [mix(20.835, 24.291, k), mix(24.136, 21.748, k)] } const [i, t] = locate(u); return bez(V.outer[i].slice(-2), V.outer[i + 1], t) }
const innerAt = (u, peak) => {
  if (u >= END) { const k = (u - END) / (1 - END); return [mix(20.835, 24.291, k), mix(21.4, 15.946, k * k)] }
  const [i, t] = locate(u)
  if (i < 3) return bez(V.inner[i].slice(-2), V.inner[i + 1], t)
  const a = bez(V.flat[i - 3].slice(-2), V.flat[i - 2], t), b = i === 3 ? bez(V.inner[3].slice(-2), V.inner[4], t) : at(V.peak, t); return [mix(a[0], b[0], peak), mix(a[1], b[1], peak)]
}
/* Streak from tail to head along the ring; full = 1 gives the exact logo contour */
function ringPath(tail, head, full, peak) {
  const N = 260, out = [], inn = []
  for (let i = 0; i <= N; i++) {
    const v = i / N, u = mix(tail, head, v), uu = u >= 1 + END ? END - 1e-6 : u % 1
    const early = clamp01((.75 - tail) / .3), w = mix(mix(Math.pow(1 - v, .7), Math.pow(v, .7), early) * .85, 1, full)
    const o = outerAt(uu), n = innerAt(uu, peak)
    out.push(o); inn.push([mix(o[0], n[0], w), mix(o[1], n[1], w)])
  }
  return 'M' + out.concat(inn.reverse()).map(p => p[0].toFixed(3) + ' ' + p[1].toFixed(3)).join('L') + 'Z'
}
const RING = {
  tail:  [[0,.29],[1,.34],[2,.42],[3,.58],[4,.655],[5,.80],[6,1]],
  head:  [[0,.50],[1,.57],[2,.68],[3,.88],[4,.99],[5,1.17],[6,1.43],[7,1.86],[8,1.96]],
  full:  [[6.5,0],[8,.45],[9,.75],[11,1]],
  peak:  [[7.8,0],[9,.5],[10,.75],[11,.9],[12,.98],[13,1]],
  scale: [[0,.36],[1,.43],[2,.5],[3,.57],[4,.67],[5,.75],[6,.80],[7,.84],[8,.892],[9,.936],[10,.963],[12,.99],[14,1],[15,1],[16,.6],[17,.42],[18,.341],[19,.311]],
}
const symbolAt = f => ringPath(curve(RING.tail, f), curve(RING.head, f), curve(RING.full, f), curve(RING.peak, f))
const SYM_X  = [[15,603.5],[16,604],[17,596],[18,570],[19,485],[20,424],[21,395.5],[22,379],[23,369],[24,362],[25,357],[26,353],[27,351],[28,343],[29,322],[30,294],[31,265],[32,244],[33,240]]
const WORD_R = [[17,740],[18,796],[19,844],[20,870],[21,886],[22,896],[23,903],[24,906],[25,908],[26,907],[27,906],[28,897],[29,876],[30,848],[31,819],[32,798],[33,794]]
const EDGE   = [[17,780],[18,655],[19,600],[20,528],[21,484],[22,455],[23,432],[24,412],[25,392],[27,350],[28,330]]
/* The original keeps the big symbol right of centre; this shift centres it and fades out */
const SHIFT  = [[17,-114],[32,0]]
/* Full splash lockup as SVG markup, in the original's pixels, centred on x = 0, y = 0. f = original frame */
function lockup(f, id = 'm') {
  const s = curve(RING.scale, f) * 296 / 28, sh = curve(SHIFT, f) - 489.5, x = curve(SYM_X, f) + sh
  let svg = `<path fill="#fff" transform="translate(${x} 0) scale(${s}) translate(-16.592 -14)" d="${symbolAt(f)}"/>`
  if (f > 17) {
    const k = 92 / 28, wr = curve(WORD_R, f) + sh, e = f >= 28 ? -2000 : curve(EDGE, f) + sh
    svg += `<defs><linearGradient id="${id}g" gradientUnits="userSpaceOnUse" x1="${e}" x2="${e + 56}" y1="0" y2="0"><stop stop-color="#000"/><stop offset="1" stop-color="#fff"/></linearGradient>
      <mask id="${id}" maskUnits="userSpaceOnUse" x="-900" y="-200" width="1800" height="400"><rect x="-900" y="-200" width="1800" height="400" fill="url(#${id}g)"/></mask></defs>
      <g mask="url(#${id})"><path fill="#fff" transform="translate(${wr - 186.16 * k} ${-14 * k}) scale(${k})" d="${WORD}"/></g>`
  }
  return svg
}
