'use client'

import { useEffect, useRef } from 'react'
import styles from './Hero.module.css'

/*
 * Liquid hover for the hero name.
 * The real DOM text stays in place (layout, a11y, entry animation). Once `active`,
 * the text is redrawn into a WebGL canvas laid over it, and the area around the
 * cursor trail ripples horizontally and smears along the movement, then settles.
 * Only on fine-pointer devices without reduced motion; otherwise renders nothing.
 */

const PAD = 48 // canvas overflow around the text so distorted edges aren't clipped
const MAX_PTS = 24
const RADIUS = 110 // css px influence radius of each trail point
const DECAY = 0.9 // per-frame strength decay (~0.6s to settle)

const VERT = `
attribute vec2 a;
varying vec2 v;
void main() { v = a * 0.5 + 0.5; gl_Position = vec4(a, 0.0, 1.0); }
`

const FRAG = `
precision highp float;
uniform sampler2D u_tex;
uniform vec2 u_res;
uniform float u_time;
uniform vec4 u_pts[${MAX_PTS}]; // x, y, strength, -
uniform vec2 u_vel[${MAX_PTS}];
varying vec2 v;
void main() {
  vec2 p = vec2(v.x, 1.0 - v.y) * u_res; // css px, y down
  vec2 off = vec2(0.0);
  for (int i = 0; i < ${MAX_PTS}; i++) {
    vec4 q = u_pts[i];
    if (q.z <= 0.0) continue;
    vec2 d = p - q.xy;
    float f = exp(-dot(d, d) / ${(RADIUS * RADIUS).toFixed(1)}) * q.z;
    off.x += sin(p.y * 0.055 - u_time * 9.0) * 14.0 * f; // liquid ripple
    off -= u_vel[i] * 0.6 * f;                            // smear along the stroke
  }
  gl_FragColor = texture2D(u_tex, (p + off) / u_res);
}
`

type Pt = { x: number; y: number; vx: number; vy: number; s: number }

interface LiquidNameProps {
  /** element holding the word spans ([data-liquid-word]); the canvas overlays it */
  targetRef: React.RefObject<HTMLDivElement | null>
  /** start once the entry animation has finished */
  active: boolean
  /** called when the canvas is ready, so the DOM text can be hidden */
  onReady: (ready: boolean) => void
}

export default function LiquidName({ targetRef, active, onReady }: LiquidNameProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const target = targetRef.current
    const canvas = canvasRef.current
    if (!active || !target || !canvas) return
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const gl = canvas.getContext('webgl', { premultipliedAlpha: true, alpha: true, antialias: false })
    if (!gl) return

    // ── program ──
    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!
      gl.shaderSource(s, src)
      gl.compileShader(s)
      return s
    }
    const prog = gl.createProgram()!
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT))
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG))
    gl.linkProgram(prog)
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return
    gl.useProgram(prog)

    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)
    const aLoc = gl.getAttribLocation(prog, 'a')
    gl.enableVertexAttribArray(aLoc)
    gl.vertexAttribPointer(aLoc, 2, gl.FLOAT, false, 0, 0)

    const tex = gl.createTexture()
    gl.bindTexture(gl.TEXTURE_2D, tex)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true)

    const uRes = gl.getUniformLocation(prog, 'u_res')
    const uTime = gl.getUniformLocation(prog, 'u_time')
    const uPts = gl.getUniformLocation(prog, 'u_pts')
    const uVel = gl.getUniformLocation(prog, 'u_vel')
    const ptsArr = new Float32Array(MAX_PTS * 4)
    const velArr = new Float32Array(MAX_PTS * 2)

    let cssW = 0
    let cssH = 0

    // ── rasterize the DOM text, glyph by glyph at its exact DOM position ──
    // returns false if nothing got drawn (layout/font not settled yet)
    const paint = (): boolean => {
      const rect = target.getBoundingClientRect()
      cssW = rect.width + PAD * 2
      cssH = rect.height + PAD * 2
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(cssW * dpr)
      canvas.height = Math.round(cssH * dpr)

      const off = document.createElement('canvas')
      off.width = canvas.width
      off.height = canvas.height
      const ctx = off.getContext('2d')!
      ctx.scale(dpr, dpr)
      ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--color-text').trim() || '#e8e4dc'
      ctx.textBaseline = 'alphabetic'

      const range = document.createRange()
      target.querySelectorAll<HTMLElement>('[data-liquid-word]').forEach((el) => {
        const cs = getComputedStyle(el)
        ctx.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`
        const node = el.firstChild
        if (!node || node.nodeType !== Node.TEXT_NODE) return
        const text = node.textContent ?? ''
        for (let i = 0; i < text.length; i++) {
          range.setStart(node, i)
          range.setEnd(node, i + 1)
          const r = range.getBoundingClientRect()
          const m = ctx.measureText(text[i])
          const baseline = r.bottom - m.fontBoundingBoxDescent
          ctx.fillText(text[i], r.left - rect.left + PAD, baseline - rect.top + PAD)
        }
      })

      // sample a horizontal band through the middle of the text
      const band = ctx.getImageData(0, Math.floor(off.height / 2), off.width, 1).data
      let drawn = false
      for (let i = 3; i < band.length; i += 4) if (band[i]) { drawn = true; break }

      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.bindTexture(gl.TEXTURE_2D, tex)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, off)
      gl.uniform2f(uRes, cssW, cssH)
      return drawn
    }

    let pts: Pt[] = []
    let raf = 0
    let last: { x: number; y: number } | null = null
    const t0 = performance.now()

    const draw = () => {
      ptsArr.fill(0)
      velArr.fill(0)
      pts.forEach((p, i) => {
        ptsArr.set([p.x, p.y, p.s, 0], i * 4)
        velArr.set([p.vx, p.vy], i * 2)
      })
      gl.uniform4fv(uPts, ptsArr)
      gl.uniform2fv(uVel, velArr)
      gl.uniform1f(uTime, (performance.now() - t0) / 1000)
      gl.clearColor(0, 0, 0, 0)
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
    }

    const tick = () => {
      pts.forEach((p) => (p.s *= DECAY))
      pts = pts.filter((p) => p.s > 0.01)
      draw()
      raf = pts.length ? requestAnimationFrame(tick) : 0
    }

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect()
      const x = e.clientX - r.left
      const y = e.clientY - r.top
      const vx = last ? x - last.x : 0
      const vy = last ? y - last.y : 0
      last = { x, y }
      const speed = Math.hypot(vx, vy)
      if (speed < 0.5) return
      pts.push({ x, y, vx: Math.max(-40, Math.min(40, vx)), vy: Math.max(-40, Math.min(40, vy)), s: Math.min(speed / 25, 1) })
      if (pts.length > MAX_PTS) pts.shift()
      if (!raf) raf = requestAnimationFrame(tick)
    }
    const onLeave = () => { last = null }

    // paint once layout and fonts have settled; retry for a few frames if empty,
    // and only hide the DOM text once the canvas really shows the name
    let cancelled = false
    let tries = 0
    const start = () => {
      if (cancelled) return
      const ok = paint()
      draw()
      if (ok) onReady(true)
      else if (++tries < 30) requestAnimationFrame(start)
    }
    document.fonts.ready.then(() => requestAnimationFrame(start))

    const ro = new ResizeObserver(() => { paint(); draw() })
    ro.observe(target)
    target.addEventListener('pointermove', onMove)
    target.addEventListener('pointerleave', onLeave)

    return () => {
      cancelled = true
      cancelAnimationFrame(raf)
      ro.disconnect()
      target.removeEventListener('pointermove', onMove)
      target.removeEventListener('pointerleave', onLeave)
      onReady(false)
    }
  }, [active, targetRef, onReady])

  return <canvas ref={canvasRef} className={styles.liquidCanvas} style={{ inset: -PAD }} aria-hidden />
}
